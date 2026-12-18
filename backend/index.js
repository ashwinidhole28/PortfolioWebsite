import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sql from "mssql";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import crypto from "crypto";

dotenv.config();

const app = express();
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    contentSecurityPolicy: false,
  })
);

const defaultOrigins = [
  "http://localhost:5173",
  "https://ashwini-dev-portfolio-website.onrender.com",
];

const envOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = [...new Set([...defaultOrigins, ...envOrigins])];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json({ limit: "10mb" }));

const isLocalDb =
  !process.env.DB_SERVER ||
  process.env.DB_SERVER === "127.0.0.1" ||
  process.env.DB_SERVER === "localhost";

const dbOptions = {
  encrypt: process.env.DB_ENCRYPT ? process.env.DB_ENCRYPT === "true" : !isLocalDb,
  trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE
    ? process.env.DB_TRUST_SERVER_CERTIFICATE === "true"
    : true,
};

if (process.env.DB_INSTANCE) {
  dbOptions.instanceName = process.env.DB_INSTANCE;
}

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER || "127.0.0.1",
  database: process.env.DB_NAME || "PortfolioDB",
  options: dbOptions,
};

const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then((pool) => {
    console.log(`Connected to SQL Server (${dbConfig.database})`);
    return pool;
  })
  .catch((err) => {
    console.error("SQL Server connection failed:", err.message);
    throw err;
  });

const mailTransporter =
  process.env.MAIL_USER && process.env.MAIL_PASS
    ? nodemailer.createTransport({
        host: process.env.MAIL_HOST || "smtp.gmail.com",
        port: Number(process.env.MAIL_PORT) || 587,
        secure: Number(process.env.MAIL_PORT) === 465,
        requireTLS: Number(process.env.MAIL_PORT) !== 465,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: {
          user: process.env.MAIL_USER.trim(),
          pass: process.env.MAIL_PASS.replace(/\s+/g, ""),
        },
      })
    : null;

async function sendContactNotification({ cleanName, cleanEmail, cleanSubject, cleanMessage }) {
  const recipient = (process.env.NOTIFY_EMAIL || process.env.MAIL_USER || "").trim();
  const subjectLine = cleanSubject || `Portfolio Inquiry from ${cleanName}`;
  const textBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`;

  if (process.env.RESEND_API_KEY) {
    if (!recipient) {
      throw new Error("NOTIFY_EMAIL or MAIL_USER is required for Resend notifications.");
    }
    const fromAddress = (process.env.MAIL_FROM || "onboarding@resend.dev").trim();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Portfolio Contact <${fromAddress}>`,
          to: [recipient],
          reply_to: cleanEmail,
          subject: subjectLine,
          text: textBody,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.message || `Resend API error (${response.status})`);
      }
      return { provider: "resend", id: data.id };
    } finally {
      clearTimeout(timer);
    }
  }

  if (!mailTransporter) {
    return null;
  }

  const info = await mailTransporter.sendMail({
    from: `"Portfolio Contact" <${process.env.MAIL_USER.trim()}>`,
    to: recipient,
    replyTo: cleanEmail,
    subject: subjectLine,
    text: textBody,
  });

  return { provider: "smtp", id: info.messageId };
}

const getJwtSecret = () => process.env.JWT_SECRET || process.env.ADMIN_TOKEN;

function safeCompare(input = "", expected = "") {
  const a = Buffer.from(String(input));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many failed login attempts. Try again in 15 minutes." },
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages sent. Please try again later." },
});

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  const secret = getJwtSecret();

  if (!secret || !token) {
    return res.status(401).json({ error: "Unauthorized: Missing admin token." });
  }

  try {
    const decoded = jwt.verify(token, secret);
    if (decoded.role !== "admin") {
      return res.status(403).json({ error: "Forbidden." });
    }
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired admin session." });
  }
}

app.post("/api/admin/login", loginLimiter, (req, res) => {
  const { password } = req.body || {};
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  const secret = getJwtSecret();

  if (!expectedPassword || !secret || !safeCompare(password, expectedPassword)) {
    return res.status(401).json({ error: "Invalid admin password." });
  }

  const token = jwt.sign({ role: "admin" }, secret, { expiresIn: "4h" });
  return res.json({ token });
});

app.get("/api/health", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT 1 AS ok, DB_NAME() AS active_db");
    res.json({
      status: "ok",
      database: result.recordset[0]?.active_db || dbConfig.database,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

app.get("/api/profile", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT TOP 1 * FROM Profile WHERE id = 1");
    const row = result.recordset[0];
    if (!row) return res.json(null);

    res.json({
      name: row.name,
      role: row.role,
      tagline: row.tagline,
      email: row.email,
      githubUrl: row.github_url,
      instagramUrl: row.instagram_url,
      telegramUrl: row.telegram_url,
      whatsappUrl: row.whatsapp_url,
      location: row.location,
      avatarUrl: row.avatar_url,
      aboutTitleTop: row.about_title_top,
      aboutTitleHighlight: row.about_title_highlight,
      aboutBio: row.about_bio,
      stat1Value: row.stat1_value,
      stat1Label: row.stat1_label,
      stat2Value: row.stat2_value,
      stat2Label: row.stat2_label,
      stat3Value: row.stat3_value,
      stat3Label: row.stat3_label,
      resumeFileName: row.resume_file_name || "",
      resumeMimeType: row.resume_mime_type || "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/profile/resume", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query(
        "SELECT TOP 1 resume_file_name, resume_mime_type, resume_file_data FROM Profile WHERE id = 1"
      );
    const row = result.recordset[0];

    if (!row || !row.resume_file_data) {
      return res.status(404).json({ error: "No resume file uploaded yet." });
    }

    const base64Part = row.resume_file_data.includes(",")
      ? row.resume_file_data.split(",")[1]
      : row.resume_file_data;
    const fileBuffer = Buffer.from(base64Part, "base64");
    const safeName = (row.resume_file_name || "resume.pdf").replace(/["\r\n]/g, "");
    const dispositionType = req.query.download ? "attachment" : "inline";

    res.setHeader("Content-Type", row.resume_mime_type || "application/pdf");
    res.setHeader("Content-Disposition", `${dispositionType}; filename="${safeName}"`);
    return res.send(fileBuffer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/profile", requireAdmin, async (req, res) => {
  try {
    const p = req.body;
    const pool = await poolPromise;

    let resumeFileName = p.resumeFileName || "";
    let resumeMimeType = p.resumeMimeType || "";
    let resumeFileData = p.resumeFileData || "";

    if (!resumeFileData && resumeFileName) {
      const existing = await pool
        .request()
        .query(
          "SELECT TOP 1 resume_file_name, resume_mime_type, resume_file_data FROM Profile WHERE id = 1"
        );
      const currentRow = existing.recordset[0];
      if (currentRow && currentRow.resume_file_name === resumeFileName) {
        resumeMimeType = resumeMimeType || currentRow.resume_mime_type || "";
        resumeFileData = currentRow.resume_file_data || "";
      }
    }

    await pool
      .request()
      .input("name", sql.NVarChar(100), p.name || "Ashwini")
      .input("role", sql.NVarChar(150), p.role || "")
      .input("tagline", sql.NVarChar(sql.MAX), p.tagline || "")
      .input("email", sql.NVarChar(150), p.email || "")
      .input("github_url", sql.NVarChar(255), p.githubUrl || "")
      .input("instagram_url", sql.NVarChar(255), p.instagramUrl || "")
      .input("telegram_url", sql.NVarChar(255), p.telegramUrl || "")
      .input("whatsapp_url", sql.NVarChar(255), p.whatsappUrl || "")
      .input("location", sql.NVarChar(150), p.location || "")
      .input("avatar_url", sql.NVarChar(sql.MAX), p.avatarUrl || "")
      .input("about_title_top", sql.NVarChar(150), p.aboutTitleTop || "")
      .input("about_title_highlight", sql.NVarChar(150), p.aboutTitleHighlight || "")
      .input("about_bio", sql.NVarChar(sql.MAX), p.aboutBio || "")
      .input("stat1_value", sql.NVarChar(50), p.stat1Value || "")
      .input("stat1_label", sql.NVarChar(100), p.stat1Label || "")
      .input("stat2_value", sql.NVarChar(50), p.stat2Value || "")
      .input("stat2_label", sql.NVarChar(100), p.stat2Label || "")
      .input("stat3_value", sql.NVarChar(50), p.stat3Value || "")
      .input("stat3_label", sql.NVarChar(100), p.stat3Label || "")
      .input("resume_file_name", sql.NVarChar(255), resumeFileName)
      .input("resume_mime_type", sql.NVarChar(120), resumeMimeType)
      .input("resume_file_data", sql.NVarChar(sql.MAX), resumeFileData)
      .execute("sp_UpsertProfile");

    const { resumeFileData: _omitted, ...safeProfile } = p;
    res.json({
      ...safeProfile,
      resumeFileName,
      resumeMimeType,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/skills", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT id, name, level, percentage FROM Skills");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/skills", requireAdmin, async (req, res) => {
  try {
    const { id, name, level = "Intermediate", percentage = 75 } = req.body;
    const skillId = id || `skill-${Date.now()}`;
    const pool = await poolPromise;

    await pool
      .request()
      .input("id", sql.NVarChar(64), skillId)
      .input("name", sql.NVarChar(100), name)
      .input("level", sql.NVarChar(50), level)
      .input("percentage", sql.Int, Number(percentage))
      .query("INSERT INTO Skills (id, name, level, percentage) VALUES (@id, @name, @level, @percentage)");

    res.status(201).json({ id: skillId, name, level, percentage: Number(percentage) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/skills/:id", requireAdmin, async (req, res) => {
  try {
    const pool = await poolPromise;
    await pool
      .request()
      .input("id", sql.NVarChar(64), req.params.id)
      .query("DELETE FROM Skills WHERE id = @id OR name = @id");
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/projects", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT * FROM Projects");
    const projects = result.recordset.map((row) => ({
      id: row.id,
      title: row.title,
      category: row.category,
      summary: row.summary,
      techStack: row.tech_stack ? JSON.parse(row.tech_stack) : [],
      liveUrl: row.live_url || "",
      repoUrl: row.repo_url || "",
      imageUrl: row.image_url || "",
      featured: Boolean(row.featured),
    }));
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/projects", requireAdmin, async (req, res) => {
  try {
    const {
      id,
      title,
      category = "Frontend",
      summary = "",
      techStack = [],
      liveUrl = "",
      repoUrl = "",
      imageUrl = "",
      featured = true,
    } = req.body;
    const projectId = id || `p-${Date.now()}`;
    const pool = await poolPromise;

    await pool
      .request()
      .input("id", sql.NVarChar(64), projectId)
      .input("title", sql.NVarChar(150), title)
      .input("category", sql.NVarChar(80), category)
      .input("summary", sql.NVarChar(sql.MAX), summary)
      .input("tech_stack", sql.NVarChar(sql.MAX), JSON.stringify(techStack))
      .input("live_url", sql.NVarChar(255), liveUrl)
      .input("repo_url", sql.NVarChar(255), repoUrl)
      .input("image_url", sql.NVarChar(sql.MAX), imageUrl)
      .input("featured", sql.Bit, featured ? 1 : 0)
      .query(`
        INSERT INTO Projects (id, title, category, summary, tech_stack, live_url, repo_url, image_url, featured)
        VALUES (@id, @title, @category, @summary, @tech_stack, @live_url, @repo_url, @image_url, @featured)
      `);

    res.status(201).json({
      id: projectId,
      title,
      category,
      summary,
      techStack,
      liveUrl,
      repoUrl,
      imageUrl,
      featured: Boolean(featured),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/projects/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      category = "Frontend",
      summary = "",
      techStack = [],
      liveUrl = "",
      repoUrl = "",
      imageUrl = "",
      featured = true,
    } = req.body;
    const pool = await poolPromise;

    await pool
      .request()
      .input("id", sql.NVarChar(64), id)
      .input("title", sql.NVarChar(150), title)
      .input("category", sql.NVarChar(80), category)
      .input("summary", sql.NVarChar(sql.MAX), summary)
      .input("tech_stack", sql.NVarChar(sql.MAX), JSON.stringify(techStack))
      .input("live_url", sql.NVarChar(255), liveUrl)
      .input("repo_url", sql.NVarChar(255), repoUrl)
      .input("image_url", sql.NVarChar(sql.MAX), imageUrl)
      .input("featured", sql.Bit, featured ? 1 : 0)
      .query(`
        UPDATE Projects
        SET title = @title,
            category = @category,
            summary = @summary,
            tech_stack = @tech_stack,
            live_url = @live_url,
            repo_url = @repo_url,
            image_url = @image_url,
            featured = @featured
        WHERE id = @id
      `);

    res.json({
      id,
      title,
      category,
      summary,
      techStack,
      liveUrl,
      repoUrl,
      imageUrl,
      featured: Boolean(featured),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/projects/:id", requireAdmin, async (req, res) => {
  try {
    const pool = await poolPromise;
    await pool
      .request()
      .input("id", sql.NVarChar(64), req.params.id)
      .query("DELETE FROM Projects WHERE id = @id");
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/messages", requireAdmin, async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query("SELECT * FROM ContactMessages ORDER BY created_at DESC");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, subject = "", message } = req.body || {};
    const cleanName = name?.trim();
    const cleanEmail = email?.trim();
    const cleanSubject = subject?.trim() || "";
    const cleanMessage = message?.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const pool = await poolPromise;
    const insertResult = await pool
      .request()
      .input("sender_name", sql.NVarChar(120), cleanName)
      .input("sender_email", sql.NVarChar(150), cleanEmail)
      .input("subject", sql.NVarChar(200), cleanSubject)
      .input("message", sql.NVarChar(sql.MAX), cleanMessage)
      .query(`
        INSERT INTO dbo.ContactMessages (sender_name, sender_email, subject, message, created_at)
        OUTPUT INSERTED.id, DB_NAME() AS active_db
        VALUES (@sender_name, @sender_email, @subject, @message, SYSUTCDATETIME())
      `);

    console.log("Saved contact message:", insertResult.recordset[0]);

    if (!process.env.RESEND_API_KEY && !mailTransporter) {
      console.warn("Mail skipped: RESEND_API_KEY or MAIL_USER/MAIL_PASS is missing in env");
      return res.status(201).json({
        status: "saved",
        message: "Message saved, though email notification is not configured yet.",
      });
    }

    try {
      const sent = await sendContactNotification({
        cleanName,
        cleanEmail,
        cleanSubject,
        cleanMessage,
      });
      console.log("Email sent:", sent);
    } catch (mailErr) {
      console.error("Contact email failed:", {
        message: mailErr.message,
        code: mailErr.code,
        command: mailErr.command,
        response: mailErr.response,
      });
      return res.status(201).json({
        status: "saved_email_failed",
        message: "Message saved, but email notification failed.",
      });
    }

    res.status(201).json({
      status: "saved_and_emailed",
      message: "Thank you! Your message has been sent.",
    });
  } catch (err) {
    console.error("POST /api/contact error:", err);
    res.status(500).json({ error: err.message || "Failed to process contact message." });
  }
});

// --- EXPERIENCES ---
app.get("/api/experiences", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query("SELECT * FROM Experiences ORDER BY sort_order ASC, id DESC");
    const rows = result.recordset.map((r) => ({
      id: r.id,
      title: r.title,
      organization: r.organization,
      period: r.period,
      location: r.location || "",
      highlights: r.highlights ? JSON.parse(r.highlights) : [],
      tags: r.tags ? JSON.parse(r.tags) : [],
    }));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/experiences", requireAdmin, async (req, res) => {
  try {
    const {
      id,
      title,
      organization,
      period,
      location = "",
      highlights = [],
      tags = [],
    } = req.body;
    if (!title || !organization || !period) {
      return res.status(400).json({ error: "Title, organization, and period are required." });
    }
    const expId = id || `exp-${Date.now()}`;
    const pool = await poolPromise;

    await pool
      .request()
      .input("id", sql.NVarChar(64), expId)
      .input("title", sql.NVarChar(150), title)
      .input("organization", sql.NVarChar(150), organization)
      .input("period", sql.NVarChar(100), period)
      .input("location", sql.NVarChar(150), location)
      .input("highlights", sql.NVarChar(sql.MAX), JSON.stringify(highlights))
      .input("tags", sql.NVarChar(sql.MAX), JSON.stringify(tags))
      .query(`
        INSERT INTO Experiences (id, title, organization, period, location, highlights, tags)
        VALUES (@id, @title, @organization, @period, @location, @highlights, @tags)
      `);

    res.status(201).json({ id: expId, title, organization, period, location, highlights, tags });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/experiences/:id", requireAdmin, async (req, res) => {
  try {
    const pool = await poolPromise;
    await pool
      .request()
      .input("id", sql.NVarChar(64), req.params.id)
      .query("DELETE FROM Experiences WHERE id = @id");
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- EDUCATION ---
app.get("/api/education", async (_req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query("SELECT * FROM Education ORDER BY sort_order ASC, id DESC");
    const rows = result.recordset.map((r) => ({
      id: r.id,
      title: r.degree,
      organization: r.institution,
      period: r.period,
      score: r.score || "",
      details: r.details || "",
      highlights: [
        ...(r.score ? [`Score: ${r.score}`] : []),
        ...(r.details ? [r.details] : []),
      ],
      tags: r.score ? [r.score] : [],
    }));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/education", requireAdmin, async (req, res) => {
  try {
    const {
      id,
      degree,
      title,
      institution,
      organization,
      period,
      score = "",
      details = "",
    } = req.body;
    const resolvedDegree = (degree || title || "").trim();
    const resolvedInstitution = (institution || organization || "").trim();

    if (!resolvedDegree || !resolvedInstitution || !period) {
      return res.status(400).json({ error: "Degree, institution, and period are required." });
    }
    const eduId = id || `edu-${Date.now()}`;
    const pool = await poolPromise;

    await pool
      .request()
      .input("id", sql.NVarChar(64), eduId)
      .input("degree", sql.NVarChar(150), resolvedDegree)
      .input("institution", sql.NVarChar(200), resolvedInstitution)
      .input("period", sql.NVarChar(100), period)
      .input("score", sql.NVarChar(100), score)
      .input("details", sql.NVarChar(sql.MAX), details)
      .query(`
        INSERT INTO Education (id, degree, institution, period, score, details)
        VALUES (@id, @degree, @institution, @period, @score, @details)
      `);

    res.status(201).json({
      id: eduId,
      title: resolvedDegree,
      organization: resolvedInstitution,
      degree: resolvedDegree,
      institution: resolvedInstitution,
      period,
      score,
      details,
      highlights: [
        ...(score ? [`Score: ${score}`] : []),
        ...(details ? [details] : []),
      ],
      tags: score ? [score] : [],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/education/:id", requireAdmin, async (req, res) => {
  try {
    const pool = await poolPromise;
    await pool
      .request()
      .input("id", sql.NVarChar(64), req.params.id)
      .query("DELETE FROM Education WHERE id = @id");
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Portfolio API running on http://localhost:${PORT}`));
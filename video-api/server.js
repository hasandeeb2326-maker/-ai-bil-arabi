const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 3000);
const ROOT = path.join(__dirname, "public");
const KLING_API_BASE = "https://api-singapore.klingai.com";
const SESSION_COOKIE = "ai_bil_arabi_owner";
const SESSION_TTL_SECONDS = 12 * 60 * 60;
const MAX_JSON_BYTES = 24 * 1024 * 1024;

function sendJson(res, status, payload, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...headers
  });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_JSON_BYTES) {
        reject(Object.assign(new Error("حجم الطلب كبير جداً."), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"));
      } catch {
        reject(Object.assign(new Error("صيغة البيانات غير صحيحة."), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function cookieValue(req, name) {
  const raw = req.headers.cookie || "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

function safeEqual(a, b) {
  const left = crypto.createHash("sha256").update(String(a)).digest();
  const right = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(left, right);
}

function sessionSecret() {
  return process.env.SESSION_SECRET || process.env.OWNER_PASSWORD || "";
}

function makeSession() {
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const signature = crypto.createHmac("sha256", sessionSecret()).update(String(expires)).digest("hex");
  return { value: expires + "." + signature, expires };
}

function isAuthenticated(req) {
  const secret = sessionSecret();
  const token = cookieValue(req, SESSION_COOKIE);
  if (!secret || !token) return false;
  const [expiresText, signature] = token.split(".");
  const expires = Number(expiresText);
  if (!Number.isInteger(expires) || expires <= Math.floor(Date.now() / 1000) || !signature) return false;
  const expected = crypto.createHmac("sha256", secret).update(String(expires)).digest("hex");
  return safeEqual(signature, expected);
}

function requireOwner(req, res) {
  if (isAuthenticated(req)) return true;
  sendJson(res, 401, { error: "انتهت الجلسة أو لم يتم تسجيل الدخول. سجّل الدخول من جديد." });
  return false;
}

async function callKling(endpoint, options) {
  const key = process.env.KLING_API_KEY;
  if (!key) {
    const error = new Error("محرك الفيديو غير مربوط بعد. يجب على مالك الخدمة إضافة KLING_API_KEY في إعدادات الخادم.");
    error.status = 503;
    throw error;
  }

  const response = await fetch(KLING_API_BASE + endpoint, {
    ...options,
    headers: {
      "Authorization": "Bearer " + key,
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    signal: AbortSignal.timeout(45000)
  });

  const raw = await response.text();
  let data;
  try { data = JSON.parse(raw); }
  catch { data = { message: raw.slice(0, 400) }; }

  if (!response.ok || (typeof data.code === "number" && data.code !== 0)) {
    const message = String(data.message || data.msg || "رفض مزود الفيديو الطلب.").slice(0, 500);
    const error = new Error(message);
    error.status = response.status >= 400 && response.status < 500 ? 400 : 502;
    throw error;
  }
  return data;
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return ({
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon"
  })[ext] || "application/octet-stream";
}

function serveStatic(urlPath, res) {
  const requested = urlPath === "/" ? "index.html" : decodeURIComponent(urlPath.replace(/^\/+/, ""));
  const filePath = path.resolve(ROOT, requested);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== path.join(ROOT, "index.html")) {
    sendJson(res, 403, { error: "غير مسموح." });
    return;
  }
  fs.readFile(filePath, (error, buffer) => {
    if (error) {
      sendJson(res, 404, { error: "الصفحة غير موجودة." });
      return;
    }
    res.writeHead(200, {
      "Content-Type": contentType(filePath),
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Content-Security-Policy": "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; media-src https: blob:; connect-src 'self'",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Cache-Control": filePath.endsWith(".html") ? "no-store" : "no-cache, must-revalidate"
    });
    res.end(buffer);
  });
}

async function handle(req, res) {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;

  if (pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, {
      status: "ok",
      providerConfigured: Boolean(process.env.KLING_API_KEY),
      passwordConfigured: Boolean(process.env.OWNER_PASSWORD)
    });
  }

  if (pathname === "/api/auth/me" && req.method === "GET") {
    return sendJson(res, 200, {
      authenticated: isAuthenticated(req),
      providerConfigured: Boolean(process.env.KLING_API_KEY)
    });
  }

  if (pathname === "/api/auth/login" && req.method === "POST") {
    const configuredPassword = process.env.OWNER_PASSWORD;
    if (!configuredPassword) {
      return sendJson(res, 503, { error: "تسجيل الدخول الخاص غير مهيّأ بعد. يجب إعداد OWNER_PASSWORD في الخادم." });
    }
    const body = await readJson(req);
    const supplied = String(body.password || "");
    if (!safeEqual(supplied, configuredPassword)) {
      return sendJson(res, 401, { error: "كلمة المرور غير صحيحة." });
    }
    const session = makeSession();
    return sendJson(res, 200, { ok: true }, {
      "Set-Cookie": SESSION_COOKIE + "=" + encodeURIComponent(session.value) +
        "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + SESSION_TTL_SECONDS
    });
  }

  if (pathname === "/api/auth/logout" && req.method === "POST") {
    return sendJson(res, 200, { ok: true }, {
      "Set-Cookie": SESSION_COOKIE + "=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0"
    });
  }

  if (pathname === "/api/generate" && req.method === "POST") {
    if (!requireOwner(req, res)) return;
    const body = await readJson(req);
    const prompt = String(body.prompt || "").trim();
    if (prompt.length < 8 || prompt.length > 4000) {
      return sendJson(res, 400, { error: "اكتب وصفاً من 8 إلى 4000 حرف." });
    }

    const duration = Number(body.duration || 10);
    const resolution = String(body.resolution || "1080p");
    const dynamicRange = String(body.dynamicRange || "sdr");
    const aspectRatio = String(body.aspectRatio || "9:16");
    const allowedRatios = ["16:9", "9:16", "1:1", "21:9", "4:3", "3:4", "adaptive"];

    if (!Number.isInteger(duration) || duration < 3 || duration > 30) {
      return sendJson(res, 400, { error: "المدة يجب أن تكون بين 3 و30 ثانية." });
    }
    if (!["720p", "1080p", "4k"].includes(resolution)) {
      return sendJson(res, 400, { error: "الدقة المختارة غير مدعومة." });
    }
    if (!["sdr", "hdr"].includes(dynamicRange) || (dynamicRange === "hdr" && resolution === "720p")) {
      return sendJson(res, 400, { error: "HDR متاح فقط بدقة 1080p أو 4K." });
    }
    if (!allowedRatios.includes(aspectRatio)) {
      return sendJson(res, 400, { error: "مقاس الفيديو غير مدعوم." });
    }

    const contents = [{ type: "prompt", text: prompt }];
    if (body.imageData) {
      const imageData = String(body.imageData);
      const match = imageData.match(/^data:(image\/(?:png|jpeg));base64,([A-Za-z0-9+/=]+)$/);
      if (!match || imageData.length > 21 * 1024 * 1024) {
        return sendJson(res, 400, { error: "ارفع صورة JPG أو PNG أصغر من 15MB." });
      }
      contents.push({ type: "first_frame", url: imageData, id: "start_frame" });
    }

    const endpoint = "/omni-video/kling-4.0";
    const settings = {
      duration,
      resolution,
      dynamic_range: dynamicRange,
    };
    if (!body.imageData) settings.aspect_ratio = aspectRatio;
    const payload = {
      contents,
      settings,
      options: { watermark_info: { enabled: false } }
    };

    const result = await callKling(endpoint, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    return sendJson(res, 200, {
      taskId: result.data && result.data.id,
      status: result.data && result.data.status || "submitted",
      requestId: result.request_id || null,
      estimatedUnits: duration * ((resolution === "4k" ? 3.5 : resolution === "1080p" ? 1.5 : 1) + (dynamicRange === "hdr" ? (resolution === "4k" ? 0.5 : 0.3) : 0))
    });
  }

  const taskMatch = pathname.match(/^\/api\/tasks\/([A-Za-z0-9_-]+)$/);
  if (taskMatch && req.method === "GET") {
    if (!requireOwner(req, res)) return;
    const taskId = taskMatch[1];
    const result = await callKling("/tasks?task_ids=" + encodeURIComponent(taskId), { method: "GET" });
    const task = Array.isArray(result.data) ? result.data[0] : result.data;
    if (!task) return sendJson(res, 404, { error: "لم يتم العثور على مهمة التوليد." });
    const outputs = Array.isArray(task.outputs) ? task.outputs : [];
    const video = outputs.find(item => item.type === "video") || null;
    return sendJson(res, 200, {
      taskId: task.id || taskId,
      status: task.status || "processing",
      message: task.message || "",
      videoUrl: video && video.url || null,
      watermarkedVideoUrl: video && video.watermark_url || null,
      duration: video && video.duration || null
    });
  }

  if (pathname.startsWith("/api/")) {
    return sendJson(res, 404, { error: "نقطة الخدمة غير موجودة." });
  }
  return serveStatic(pathname, res);
}

const server = http.createServer((req, res) => {
  handle(req, res).catch(error => {
    const status = Number(error.status || 500);
    if (status >= 500) console.error("Request failed:", error.message);
    if (!res.headersSent) sendJson(res, status, {
      error: status >= 500 ? "حدث خطأ في الخدمة. جرّب مرة أخرى لاحقاً." : error.message
    });
    else res.end();
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("AI بالعربي private video studio listening on port " + PORT);
});
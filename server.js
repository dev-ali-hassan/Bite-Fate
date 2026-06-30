const http = require("http");
const fs = require("fs");
const path = require("path");

const rootDir = __dirname;
const port = Number(process.env.PORT || 4173);
const env = loadEnvFile(path.join(rootDir, ".env"));
const geminiApiKey = process.env.GEMINI_API_KEY || env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || env.GOOGLE_API_KEY || "";
const geminiModel = process.env.GEMINI_MODEL || env.GEMINI_MODEL || "gemini-2.5-flash";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);

    if (url.pathname === "/api/ai-status" && request.method === "GET") {
      return sendJson(response, 200, { configured: Boolean(geminiApiKey), model: geminiModel });
    }

    if (url.pathname === "/api/generate-recipe" && request.method === "POST") {
      return handleGenerateRecipe(request, response);
    }

    if (url.pathname.startsWith("/api/")) {
      return sendJson(response, 404, { message: "API route not found." });
    }

    return serveStaticFile(url.pathname, response);
  } catch (error) {
    return sendJson(response, 500, { message: "Server error." });
  }
});

server.listen(port, () => {
  console.log(`Bite Fate is running at http://localhost:${port}`);
  console.log(geminiApiKey ? "Gemini API key loaded from .env." : "No Gemini API key found in .env.");
});

async function handleGenerateRecipe(request, response) {
  if (!geminiApiKey) {
    return sendJson(response, 400, { message: "GEMINI_API_KEY is missing from .env." });
  }

  const body = await readRequestBody(request);
  const prompt = String(body.prompt || "").trim();

  if (!prompt) {
    return sendJson(response, 400, { message: "Prompt is required." });
  }

  const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${encodeURIComponent(geminiApiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.85,
        responseMimeType: "application/json"
      }
    })
  });

  const payload = await geminiResponse.json().catch(() => ({}));

  if (!geminiResponse.ok) {
    return sendJson(response, geminiResponse.status, {
      message: payload.error?.message || "Gemini request failed."
    });
  }

  const text = (payload.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || "")
    .join("\n")
    .trim();

  return sendJson(response, 200, { text });
}

function serveStaticFile(pathname, response) {
  const cleanPath = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
  const filePath = path.resolve(rootDir, `.${cleanPath}`);

  if (!filePath.startsWith(rootDir) || cleanPath.includes("/.git") || path.basename(filePath).startsWith(".")) {
    return sendText(response, 404, "Not found");
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      return sendText(response, 404, "Not found");
    }

    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream"
    });
    response.end(content);
  });
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk;

      if (body.length > 100000) {
        request.destroy();
        reject(new Error("Request body too large."));
      }
    });

    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
  });
}

function sendJson(response, status, payload) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function sendText(response, status, text) {
  response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(text);
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  return fs
    .readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .reduce((values, line) => {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith("#")) {
        return values;
      }

      const separator = trimmed.indexOf("=");

      if (separator === -1) {
        return values;
      }

      const key = trimmed.slice(0, separator).trim();
      const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
      values[key] = value;
      return values;
    }, {});
}

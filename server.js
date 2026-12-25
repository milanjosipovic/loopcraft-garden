import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3456;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".gif": "image/gif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function safeResolve(baseDir, requestPath) {
  const cleanPath = decodeURIComponent(requestPath.split("?")[0]);
  const resolved = path.resolve(baseDir, "." + cleanPath);
  if (!resolved.startsWith(baseDir)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || "/";

  // Serve standalone super challenges under /super-challenges/...
  if (urlPath.startsWith("/super-challenges")) {
    const targetPath = safeResolve(__dirname, urlPath);
    if (!targetPath) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      res.end("Forbidden");
      return;
    }
    serveFileOrDir(targetPath, res);
    return;
  }

  // Serve main app from /app
  const appRoot = path.join(__dirname, "app");
  const mappedPath = urlPath === "/" ? "/index.html" : urlPath;
  const targetPath = safeResolve(appRoot, mappedPath);

  if (!targetPath) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }

  serveFileOrDir(targetPath, res);
});

function serveFileOrDir(targetPath, res) {
  fs.stat(targetPath, (err, stats) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const finalPath = stats.isDirectory()
      ? path.join(targetPath, "index.html")
      : targetPath;

    fs.readFile(finalPath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("404 Not Found");
        return;
      }

      const ext = path.extname(finalPath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  });
}

server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n🚀 LoopCraft Studio is running at http://127.0.0.1:${PORT}`);
  console.log(`   Press Ctrl+C to stop.\n`);
});

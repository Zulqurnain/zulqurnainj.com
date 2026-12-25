// Serves out/ the way the live site is served, on a free port of this computer.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".xml": "text/xml", ".md": "text/markdown; charset=utf-8", ".woff2": "font/woff2",
  ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon",
};

// Stands in for the assistant, which is a separate program.
const WIDGET = "window.__widget = true;";

export async function startServer(root = "out") {
  const state = { root, delay: 0, down: false, requests: [] };
  const isFile = (path) => existsSync(path) && statSync(path).isFile();

  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    state.requests.push(path);
    if (state.down) return request.socket.destroy();
    if (state.delay) await new Promise((done) => setTimeout(done, state.delay));
    if (path.startsWith("/assistant/")) {
      response.writeHead(200, { "content-type": path.endsWith(".js") ? TYPES[".js"] : TYPES[".html"], "cache-control": "no-cache" });
      return response.end(path.endsWith(".js") ? WIDGET : "<title>assistant</title>assistant");
    }
    const file = normalize(join(state.root, path));
    const found = [file, join(file, "index.html"), `${file}.html`, join(file.replace(/\.md$/, ""), "index.md")].find(isFile);
    const served = found ?? join(state.root, "404/index.html");
    response.writeHead(found ? 200 : 404, { "content-type": TYPES[extname(served)] ?? "application/octet-stream" });
    response.end(readFileSync(served));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return {
    state,
    base: `http://localhost:${server.address().port}`,
    close: () => new Promise((done) => { server.closeAllConnections(); server.close(done); }),
  };
}

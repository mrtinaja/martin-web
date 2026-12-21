// Local QA preview of exactly the files deployed to Render; no application backend.
import {createServer} from "node:http";
import {readFile, stat} from "node:fs/promises";
import {resolve, relative, isAbsolute, extname, sep} from "node:path";

const root = resolve("out");
await stat(resolve(root, "index.html"));
const types = {".html":"text/html; charset=utf-8", ".css":"text/css", ".js":"text/javascript", ".json":"application/json", ".svg":"image/svg+xml", ".png":"image/png", ".ico":"image/x-icon", ".woff":"font/woff", ".woff2":"font/woff2", ".txt":"text/plain; charset=utf-8"};
const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, {Allow: "GET, HEAD"}).end(); return;
    }
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = resolve(root, "." + path);
    const child = relative(root, file);
    if (isAbsolute(child) || child === ".." || child.startsWith(".." + sep)) {
      response.writeHead(403).end(); return;
    }
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, {"Content-Type": types[extname(file)] ?? "application/octet-stream", "X-Content-Type-Options":"nosniff"});
    response.end(request.method === "HEAD" ? undefined : body);
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 404).end();
  }
});
server.listen(4173, "127.0.0.1", () => console.log("Static export preview: http://127.0.0.1:4173"));
for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => server.close());

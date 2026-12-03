import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

const root = resolve("dist");
const port = Number(process.argv[2] ?? 4348);
const useBrotli = !process.argv.includes("--uncompressed");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};
const compressible = new Set([
  ".html",
  ".css",
  ".js",
  ".json",
  ".xml",
  ".txt",
  ".svg",
]);

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    let file = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (file !== root && !file.startsWith(root + sep))
      throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");

    const extension = extname(file);
    const acceptsBrotli = /(?:^|,\s*)br(?:,|$)/.test(
      request.headers["accept-encoding"] ?? "",
    );
    const compress = useBrotli && compressible.has(extension) && acceptsBrotli;
    const content = await readFile(file);
    const body = compress
      ? brotliCompressSync(content, {
          params: { [constants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : content;
    const headers = {
      "Content-Type": types[extension] ?? "application/octet-stream",
      "Content-Length": body.length,
      Vary: "Accept-Encoding",
    };
    if (compress) headers["Content-Encoding"] = "br";
    if (url.pathname.startsWith("/assets/"))
      headers["Cache-Control"] = "public, max-age=86400";
    if (url.pathname.startsWith("/_astro/"))
      headers["Cache-Control"] = "public, max-age=31536000, immutable";
    response.writeHead(200, headers);
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    response.end(
      await readFile(resolve(root, "404.html")).catch(() => "Not found"),
    );
  }
}).listen(port, "127.0.0.1", () => {
  console.log(
    `Audit preview at http://127.0.0.1:${port}/ (${useBrotli ? "Brotli" : "uncompressed"})`,
  );
});

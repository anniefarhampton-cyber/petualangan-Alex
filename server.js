const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIK = path.join(__dirname, "public");

http.createServer((req, res) => {
  let f = path.join(PUBLIK, req.url === "/" ? "index.html" : req.url);
  if (!f.startsWith(PUBLIK)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end("404 - halaman tersesat di pantry"); }
    const tipe = f.endsWith(".html") ? "text/html; charset=utf-8"
               : f.endsWith(".png") ? "image/png" : "application/octet-stream";
    res.writeHead(200, { "Content-Type": tipe });
    res.end(data);
  });
}).listen(PORT, () => console.log("Petualangan Alex jalan di port " + PORT));

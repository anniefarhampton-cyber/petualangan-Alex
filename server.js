const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

// cari index.html di beberapa kemungkinan lokasi
const KANDIDAT = [
  path.join(__dirname, "public", "index.html"),
  path.join(__dirname, "index.html"),
  path.join(__dirname, "petualangan-alex.html")
];
const INDEX = KANDIDAT.find(f => fs.existsSync(f));

http.createServer((req, res) => {
  if (!INDEX) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("index.html tidak ditemukan di repo. Lokasi yang dicek:\n" + KANDIDAT.join("\n"));
  }
  fs.readFile(INDEX, (err, data) => {
    if (err) { res.writeHead(404); return res.end("404 - halaman tersesat di pantry"); }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
}).listen(PORT, () => console.log("Petualangan Alex jalan di port " + PORT + " | index: " + INDEX));

const express = require("express");
const compression = require("compression");

const app = express();
const port = process.env.PORT || 5000;

// 지운 페이지로 들어오면 홈으로 보냄 (예전 링크·북마크 대비)
const removed = ["/blog", "/blog-post", "/blog-post-1", "/blog-post-2", "/blog-post-3", "/blog-write", "/login", "/signup"];
app.get(removed, (req, res) => res.redirect(301, "/"));
app.get(["/index", "/index.html"], (req, res) => res.redirect(301, "/"));

app.use(compression());
app.use(express.static("public"));
app.use(express.static("public/html", { extensions: ["html"] })); // /nori → nori.html

app.use((req, res) => {
  res.status(404).send("<h1>404 Not Found</h1><p>페이지를 찾을 수 없습니다.</p>");
});

app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다`);
});

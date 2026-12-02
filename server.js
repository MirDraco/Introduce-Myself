const express = require("express");
const compression = require("compression");

const app = express();
const port = process.env.PORT || 5000;

app.disable("x-powered-by"); // 서버 종류(Express)를 드러내지 않음

// 보안 헤더
// - CSP: 이 사이트가 실제로 쓰는 출처만 허용 (인라인 스크립트/스타일 없음)
//   · script: 자기 자신 + Firebase SDK(gstatic)
//   · img: 자기 자신 + Firebase Storage(갤러리 이미지)
//   · connect: Firestore API(갤러리 목록)
//   · Cloudflare Web Analytics(방문자 통계): 스크립트는 static.cloudflareinsights.com,
//     전송은 같은 도메인의 /cdn-cgi/rum('self') 또는 cloudflareinsights.com
const csp = [
  "default-src 'none'",
  "script-src 'self' https://www.gstatic.com https://static.cloudflareinsights.com",
  "style-src 'self'",
  "img-src 'self' https://firebasestorage.googleapis.com",
  "connect-src 'self' https://firestore.googleapis.com https://cloudflareinsights.com",
  "font-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

app.use((req, res, next) => {
  res.set({
    "Content-Security-Policy": csp,
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Opener-Policy": "same-origin",
  });
  next();
});

// 지운 페이지로 들어오면 홈으로 보냄 (예전 링크·북마크 대비)
const removed = ["/blog", "/blog-post", "/blog-post-1", "/blog-post-2", "/blog-post-3", "/blog-write", "/login", "/signup"];
app.get(removed, (req, res) => res.redirect(301, "/"));
app.get(["/index", "/index.html"], (req, res) => res.redirect(301, "/"));

app.use(compression());
app.use(express.static("public"));
app.use(express.static("public/html", { extensions: ["html"] })); // /nori → nori.html

app.use((req, res) => {
  res.status(404).type("html").send("<h1>404 Not Found</h1><p>페이지를 찾을 수 없습니다.</p>");
});

app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다`);
});

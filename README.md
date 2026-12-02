
# 🐉 Mir의 개인 페이지


## 📅 작업 내역
- **2025-09-10** : `styles.css` 생성
- **2025-09-11** : `whoami.html` 생성
- **2025-09-16** : `whoami.css` 생성
- **2025-09-24** : `index.html` 생성
- **2025-09-24** : `nori.html` 생성
- **2025-09-25** : `my-characters.html` 생성
- **2025-09-25** : `my-characters.css` 생성
- **2025-09-25** : `lai.html`, `ruon.html` 생성
- **2025-09-25** : `lai.css`, `ruon.css`, `nori.css` 생성
- **2025-09-26** : 폴더 구조 정리 (HTML을 `html/` 폴더로, CSS를 `css/` 폴더로 이동)
- **2025-09-26** : `common.css` 생성 및 코드 최적화 (중복 제거, 성능 향상)
- **2025-09-26** : 이미지 대용량 최적화 및 압축 작업
- **2025-09-26** : CSS Multi-column Layout을 활용한 Masonry 갤러리 구현
- **2025-09-27** : 캐릭터별 압축 이미지 폴더 구조 정리 (`nori-compress/`, `lai-compress/`, `ruon-compress/`)
- **2026-11-29** : 사이트 정리 — 블로그, 로그인/회원가입, 사진 업로드, 테마 스위치·파티클 효과 삭제. 갤러리는 읽기 전용으로 바꾸고, 사진 확대를 jQuery 없는 자체 lightbox로 교체. `PORT` 환경변수 지원, pm2 의존성 제거
- **2026-12-02** : 보안 점검 후 수정 — Firebase 보안 규칙 파일 추가(`firebase/`), express·compression 취약점 패치, 보안 헤더(CSP 등) 추가, 외부 아이콘 CDN 제거(`public/icons/`), Docker 비root·읽기 전용 실행 및 포트를 localhost로 제한


---

## 💡 아이디어
- [x] 내 캐릭터 페이지에 들어갈 때 자캐마다 선택지를 주고 들어가게 만들기
- [x] 캐릭터 시트지를 먼저 두고 아래에 갤러리를 만들기
- [x] 이미지 최적화 및 압축으로 웹 성능 향상
- [x] 캐릭터별 전용 이미지 폴더 구조 정리 및 갤러리 완성
- [ ] 캐릭터별 배경 디자인 다시 하기
- [ ] 캐릭터별 배경 애니메이션 효과 주기
- [ ] ~~캐릭터마다 있는 뒷 배경 테마를 전환할 수 있게 만들기~~ (2026-11 삭제)
- [x] 캐릭터 사진 누르면 확대와 전환 가능 기능 (`<dialog>` 기반 자체 구현)
- [x] Masonry 스타일 갤러리 레이아웃 구현 (CSS Multi-column 활용)
- [ ] ~~로그인 / 회원가입 / 사진 업로드 / 블로그~~ (2026-11 삭제)
- [ ] 웹 디자인 새로 하기
- [ ] 내 캐릭터는 몇살일까요? 만들기

---


## 🚀 성능 최적화 (Optimization)
- [x] **Lazy Loading 적용**: `nori.html` 갤러리 이미지에 적용 완료
- [x] **서버 압축(Compression) 적용**: Gzip/Brotli 미들웨어 추가 완료
- [ ] **이미지 포맷 변환**: PNG -> WebP 변환으로 용량 절감 필요
- [ ] **이미지 사이즈 명시**: CLS 방지를 위한 width/height 속성 추가 필요

---

## 🔒 Firebase 보안 규칙
사이트는 갤러리를 읽기만 하므로, Firebase 콘솔의 규칙을 저장소의 파일과 똑같이 맞춰 둔다.
- Firestore: `firebase/firestore.rules` → Firebase 콘솔 › Firestore Database › 규칙
- Storage: `firebase/storage.rules` → Firebase 콘솔 › Storage › 규칙
- 그림 추가·삭제는 Firebase 콘솔에서 직접 한다 (사이트에는 쓰기 기능 없음)

---

> 이 프로젝트는 Mir의 취미와 성장 기록을 담은 개인 웹사이트입니다.

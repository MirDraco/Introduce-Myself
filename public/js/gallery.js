// Character gallery: reads images from Firestore (read-only) and opens them in a lightbox.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  where,
  orderBy,
  getDocs,
  limit,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore-lite.js";

const app = initializeApp({
  apiKey: "AIzaSyBwPmTcn27A7KAkU7Cwe0xqIrJHZKPbLWU",
  authDomain: "mirdraco-dev.firebaseapp.com",
  projectId: "mirdraco-dev",
  appId: "1:748307894543:web:4d03c279d8ef484e50ae7a",
});
const db = getFirestore(app);

const character = document.body.dataset.character;
const gallery = document.querySelector(".picture-container");
const status = document.querySelector(".gallery-status");

/* ---------- lightbox ---------- */

const dialog = document.querySelector(".lightbox");
const dialogImg = dialog.querySelector("img");
const dialogCaption = dialog.querySelector("figcaption");
let items = [];
let current = 0;

function show(index) {
  current = (index + items.length) % items.length;
  const { src, title } = items[current];
  dialogImg.src = src;
  dialogImg.alt = title || "";
  dialogCaption.textContent = title || "";
  dialogCaption.hidden = !title;
  const multiple = items.length > 1;
  dialog.querySelector(".lb-prev").hidden = !multiple;
  dialog.querySelector(".lb-next").hidden = !multiple;
}

function open(list, index) {
  items = list;
  show(index);
  if (!dialog.open) dialog.showModal();
}

dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
dialog.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
dialog.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
dialog.addEventListener("click", (e) => {
  if (e.target === dialog || e.target.classList.contains("lightbox-inner")) dialog.close();
});
dialog.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

const sheet = document.querySelector(".character-sheet");
sheet?.addEventListener("click", () => open([{ src: sheet.src, title: sheet.alt }], 0));

/* ---------- gallery ---------- */

async function loadGallery() {
  try {
    const q = query(collection(db, "gallery"), where("character", "==", character), orderBy("createdAt", "asc"),
      limit(300), // Firestore 규칙과 맞춘 최대 개수
    );
    const snapshot = await getDocs(q);
    const list = snapshot.docs.map((doc) => {
      const data = doc.data();
      return { src: data.imageUrl, title: data.title || "", alt: data.description || data.title || "" };
    });

    if (list.length === 0) {
      status.textContent = "아직 올라온 그림이 없어요.";
      return;
    }

    status.remove();
    list.forEach((item, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "picture-item";
      button.setAttribute("aria-label", item.title || `그림 ${i + 1} 크게 보기`);
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt;
      img.loading = "lazy";
      img.decoding = "async";
      button.append(img);
      button.addEventListener("click", () => open(list, i));
      gallery.append(button);
    });
  } catch (error) {
    console.error("Failed to load gallery:", error);
    status.textContent = "그림을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.";
  }
}

loadGallery();

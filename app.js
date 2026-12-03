// ============================================================
// Notlarım — uygulamanın tüm davranışı bu dosyada.
// Notlar tarayıcının hafızasında (localStorage) saklanır.
// ============================================================

const STORAGE_KEY = "notlarim";

// --- Sayfadaki elemanlara erişim ---
const listEl = document.getElementById("note-list");
const searchEl = document.getElementById("search");
const titleEl = document.getElementById("note-title");
const contentEl = document.getElementById("note-content");
const editorArea = document.getElementById("editor-area");
const emptyState = document.getElementById("empty-state");
const pinBtn = document.getElementById("pin-note");
const statusEl = document.getElementById("status");

// --- Uygulamanın durumu ---
let notes = loadNotes();   // tüm notlar
let activeId = null;       // şu an açık olan notun kimliği

// ---------- Kaydetme / yükleme ----------
function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  statusEl.textContent = "Kaydedildi ✓";
}

// ---------- Not işlemleri ----------
function createNote() {
  const note = {
    id: Date.now().toString(),
    title: "",
    content: "",
    pinned: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  notes.unshift(note);
  saveNotes();
  openNote(note.id);
  titleEl.focus();
}

function openNote(id) {
  activeId = id;
  const note = notes.find((n) => n.id === id);
  if (!note) return showEmpty();

  emptyState.hidden = true;
  editorArea.hidden = false;
  titleEl.value = note.title;
  contentEl.value = note.content;
  pinBtn.classList.toggle("pinned", note.pinned);
  statusEl.textContent = "";
  renderList();
}

function updateActiveNote(changes) {
  const note = notes.find((n) => n.id === activeId);
  if (!note) return;
  Object.assign(note, changes, { updatedAt: Date.now() });
  saveNotes();
  renderList();
}

function deleteActiveNote() {
  if (!activeId) return;
  if (!confirm("Bu not silinsin mi?")) return;
  notes = notes.filter((n) => n.id !== activeId);
  saveNotes();
  showEmpty();
}

function showEmpty() {
  activeId = null;
  editorArea.hidden = true;
  emptyState.hidden = false;
  renderList();
}

// ---------- Listeyi ekrana çizme ----------
function renderList() {
  const query = searchEl.value.toLowerCase().trim();

  const visible = notes
    .filter((n) =>
      (n.title + " " + n.content).toLowerCase().includes(query)
    )
    // Sabitlenenler üstte, sonra en son düzenlenen üstte
    .sort((a, b) => (b.pinned - a.pinned) || (b.updatedAt - a.updatedAt));

  listEl.innerHTML = "";

  if (visible.length === 0) {
    const li = document.createElement("li");
    li.textContent = query ? "Sonuç bulunamadı" : "Henüz not yok";
    li.style.color = "var(--muted)";
    li.style.cursor = "default";
    listEl.appendChild(li);
    return;
  }

  for (const note of visible) {
    const li = document.createElement("li");
    if (note.id === activeId) li.classList.add("active");

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = (note.pinned ? "📌 " : "") + (note.title || "Başlıksız not");

    const preview = document.createElement("div");
    preview.className = "preview";
    preview.textContent = note.content.slice(0, 80) || "Boş";

    const date = document.createElement("div");
    date.className = "date";
    date.textContent = new Date(note.updatedAt).toLocaleString("tr-TR");

    li.append(title, preview, date);
    li.addEventListener("click", () => openNote(note.id));
    listEl.appendChild(li);
  }
}

// ---------- Yedekleme ----------
function exportNotes() {
  const blob = new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "notlarim-yedek-" + new Date().toISOString().slice(0, 10) + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
}

function importNotes(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error();
      // Aynı kimlikte not varsa yenisiyle değiştir, yoksa ekle
      const byId = new Map(notes.map((n) => [n.id, n]));
      imported.forEach((n) => byId.set(n.id, n));
      notes = [...byId.values()];
      saveNotes();
      renderList();
      alert(imported.length + " not yüklendi.");
    } catch {
      alert("Bu dosya geçerli bir yedek değil.");
    }
  };
  reader.readAsText(file);
}

// ---------- Olaylar (tıklama, yazma vb.) ----------
document.getElementById("new-note").addEventListener("click", createNote);
document.getElementById("delete-note").addEventListener("click", deleteActiveNote);
document.getElementById("export").addEventListener("click", exportNotes);
document.getElementById("import").addEventListener("change", (e) => {
  if (e.target.files[0]) importNotes(e.target.files[0]);
  e.target.value = "";
});

titleEl.addEventListener("input", () => updateActiveNote({ title: titleEl.value }));
contentEl.addEventListener("input", () => updateActiveNote({ content: contentEl.value }));
searchEl.addEventListener("input", renderList);

pinBtn.addEventListener("click", () => {
  const note = notes.find((n) => n.id === activeId);
  if (!note) return;
  updateActiveNote({ pinned: !note.pinned });
  pinBtn.classList.toggle("pinned", note.pinned);
});

// Uygulama açılınca listeyi göster
renderList();

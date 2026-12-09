const photoInput = byId("photo");
const photoButton = byId("recognize");
const photoStatus = byId("photo-status");
const conditionField = byId("custom");
const ocrLibrary = "https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js";
let selectedPhoto;
let engineLoading;

function loadOcrEngine() {
  if (!engineLoading) {
    engineLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = ocrLibrary;
      script.onload = () => resolve(window.Tesseract);
      script.onerror = () => {
        script.remove();
        reject(new Error("Библиотека распознавания недоступна."));
      };
      document.head.append(script);
    }).catch(error => {
      engineLoading = undefined;
      throw error;
    });
  }
  return engineLoading;
}

photoInput.addEventListener("change", () => {
  selectedPhoto = photoInput.files[0];
  photoButton.disabled = !selectedPhoto;
  photoStatus.textContent = selectedPhoto ? "Фото выбрано." : "";
});

conditionField.addEventListener("paste", event => {
  const image = Array.from(event.clipboardData?.files ?? []).find(file => file.type.startsWith("image/"));
  if (!image) return;
  event.preventDefault();
  selectedPhoto = image;
  photoInput.value = "";
  photoButton.disabled = false;
  photoStatus.textContent = "Скриншот вставлен.";
});

photoButton.addEventListener("click", async () => {
  if (!selectedPhoto) return;
  const image = selectedPhoto;
  const original = conditionField.value;
  let worker;
  photoButton.disabled = true;
  photoInput.disabled = true;
  conditionField.readOnly = true;
  photoStatus.textContent = "Загружаю модуль распознавания…";
  try {
    const engine = await loadOcrEngine();
    worker = await engine.createWorker(["rus", "eng"], 1, {
      logger({ status, progress }) {
        if (status === "recognizing text") photoStatus.textContent = `Распознаю текст… ${Math.round(progress * 100)}%`;
      }
    });
    photoStatus.textContent = "Распознаю текст…";
    const { data } = await worker.recognize(image);
    const recognized = data.text.trim();
    if (recognized) conditionField.value = [original, recognized].filter(Boolean).join("\n");
    photoStatus.textContent = recognized
      ? "Проверь распознанное условие, особенно формулы, и выбери тип задачи."
      : "Текст не найден. Попробуй более чёткий снимок.";
  } catch {
    photoStatus.textContent = "Распознавание недоступно. Проверь интернет или введи условие вручную.";
  } finally {
    worker?.terminate().catch(() => {});
    photoInput.disabled = false;
    conditionField.readOnly = false;
    photoButton.disabled = false;
  }
});

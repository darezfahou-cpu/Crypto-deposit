const address = "bc1qep6kylzhquetpm64fmjz3rx9yuu7vgas9tg8e8";
const copyButton = document.getElementById("copyAddress");
const copyStatus = document.getElementById("copyStatus");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address);
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = address;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
  }

  copyStatus.textContent = "Address copied";
  copyButton.querySelector(".copy-icon").style.background = "#155e3d";
  window.setTimeout(() => {
    copyStatus.textContent = "";
  }, 1800);
});

const duration = 30 * 60;
let remaining = duration;
const timer = document.getElementById("timer");
const progress = document.getElementById("progress");

const updateTimer = () => {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  timer.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
  progress.style.width = `${(remaining / duration) * 100}%`;

  if (remaining > 0) {
    remaining -= 1;
  } else {
    timer.textContent = "Expired";
    progress.style.width = "0%";
  }
};

updateTimer();
window.setInterval(updateTimer, 1000);

const input = document.getElementById("imageUpload");
const dropzone = document.getElementById("dropzone");
const uploadEmpty = document.getElementById("uploadEmpty");
const previewWrap = document.getElementById("previewWrap");
const preview = document.getElementById("preview");
const removeImage = document.getElementById("removeImage");

const showImage = (file) => {
  if (!file || !file.type.startsWith("image/")) return;
  if (file.size > 10 * 1024 * 1024) {
    alert("Please choose an image smaller than 10 MB.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;
    uploadEmpty.hidden = true;
    previewWrap.hidden = false;
  };
  reader.readAsDataURL(file);
};

input.addEventListener("change", () => showImage(input.files[0]));

removeImage.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  input.value = "";
  preview.removeAttribute("src");
  previewWrap.hidden = true;
  uploadEmpty.hidden = false;
});

["dragenter", "dragover"].forEach((name) => {
  dropzone.addEventListener(name, (event) => {
    event.preventDefault();
    dropzone.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((name) => {
  dropzone.addEventListener(name, (event) => {
    event.preventDefault();
    dropzone.classList.remove("dragging");
  });
});

dropzone.addEventListener("drop", (event) => showImage(event.dataTransfer.files[0]));

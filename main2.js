const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const previewImg = document.getElementById("previewImg");
const fileInfo = document.getElementById("fileInfo");
const progress = document.getElementById("progress");

// Open file dialog on click
dropArea.addEventListener("click", () => fileInput.click());

// Handle file input
fileInput.addEventListener("change", handleFiles);

// Drag events
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("dragover");
  handleFiles(e.dataTransfer);
});

function handleFiles(input) {
  const file = input.files[0];
  if (!file) return;

  preview.style.display = "block";
  fileInfo.textContent = `${file.name} (${(file.size / 1024).toFixed(2)} KB)`;

  // Show image preview if image
  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (e) => (previewImg.src = e.target.result);
    reader.readAsDataURL(file);
  } else {
    previewImg.src = "";
    previewImg.alt = "No preview available";
  }

  // Simulate upload
  simulateUpload();
}

function simulateUpload() {
  progress.style.width = "0%";
  let width = 0;
  const interval = setInterval(() => {
    width += 10;
    progress.style.width = width + "%";
    if (width >= 100) {
      clearInterval(interval);
      setTimeout(() => alert("File uploaded successfully!"), 500);
    }
  }, 200);
}

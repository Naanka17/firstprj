// làm cái nút lưu ảnh
const saveBtn = document.getElementById("saveBtn");
const main = document.querySelector(".main");

saveBtn.addEventListener("click", async () => {
  saveBtn.style.display = "none";

  const inn1 = document.getElementById("inn1");
  const inn2 = document.getElementById("inn2");

  // tắt blur tạm thời
  inn1.classList.add("no-export-blur");
  inn2.classList.add("no-export-blur");

  const canvas = await html2canvas(main, {
    scale: 2,
    backgroundColor: null,
  });

  // bật lại blur
  inn1.classList.remove("no-export-blur");
  inn2.classList.remove("no-export-blur");

  const link = document.createElement("a");
  link.download = "my-story.png";
  link.href = canvas.toDataURL();
  link.click();

  saveBtn.style.display = "block";
});

// intro
const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  intro.classList.add("fade-out");
  localStorage.setItem("introSeen", "true");
});

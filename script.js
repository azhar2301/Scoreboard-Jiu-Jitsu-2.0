// SCOREBOARD JIU-JITSU TWO POINT O ASEKKKK
let minutes = 0;
let seconds = 0;
let interval = null;

// --- audio ---
const startSound = new Audio("belPertandingan.mp3");
const endSound = new Audio("jamWaker.mp3");

// update tampilan waktu
function updateTimerDisplay() {
  const display = document.getElementById("timer");
  const m = minutes.toString().padStart(2, "0");
  const s = seconds.toString().padStart(2, "0");
  display.textContent = `${m}:${s}`;
}

// mulai timer
function startTimer() {
  if (interval) return;

  // bunyi start langsung
  startSound.currentTime = 0;
  startSound.play();

  interval = setInterval(() => {
    // --- biar bunyi pas di 00:00 ---
    if (minutes === 0 && seconds === 2) {
      endSound.currentTime = 0;
      endSound.play(); // 🔊 Bunyi jam waker saat 00:01
    }

    // --- supaya waktu bener bener habis, langsung stop ---
    if (minutes === 0 && seconds === 0) {
      clearInterval(interval);
      interval = null;
      updateTimerDisplay(); // pastikan tampilannya tetap 00:00
      return;
    }

    // kurangi waktu
    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }

    updateTimerDisplay();
  }, 1000);
}

// pause timer
function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

// reset semua data
function resetTimer() {
  pauseTimer();

  minutes = parseInt(localStorage.getItem("durasiWaktu")) || 0;
  seconds = 0;
  updateTimerDisplay();

  // reset semua nilai poin, advantage, & penalty
  ["merah", "biru"].forEach((color) => {
    ["Score", "Adv", "Pen"].forEach((type) => {
      document.getElementById(`${color}${type}`).textContent = "0";
    });
  });

  // tutup overlay pemenang (kalo ada)
  const overlay = document.getElementById("winnerOverlay");
  if (overlay) overlay.style.display = "none";

  const text = document.getElementById("winnerText");
  if (text) text.textContent = "";
}

// fungsi tambah poin / advantage / penalty
function add(color, type, value) {
  const id = `${color}${type.charAt(0).toUpperCase() + type.slice(1)}`;
  const el = document.getElementById(id);
  let current = parseInt(el.textContent);

  current += value;

  // ngebatesin advantage & penalty supaya kaga negatif
  if ((type === "adv" || type === "pen") && current < 0) current = 0;

  // untuk poin (score) biar bisa negatif
  el.textContent = current;
}

// fungsi menampilkan pemenang manual
function tampilkanPemenang(sudutMenang) {
  const overlay = document.getElementById("winnerOverlay");
  const winnerBox = overlay.querySelector(".winner-box");
  const winnerText = document.getElementById("winnerText");

  winnerBox.classList.remove("red", "blue");
  let nama = "";

  if (sudutMenang === "merah") {
    nama = localStorage.getItem("namaMerah") || "Sudut Merah";
    winnerBox.classList.add("red");
    winnerText.textContent = `🏆 Dimenangkan oleh ${nama} 🏆`;
  } else if (sudutMenang === "biru") {
    nama = localStorage.getItem("namaBiru") || "Sudut Biru";
    winnerBox.classList.add("blue");
    winnerText.textContent = `🏆 Dimenangkan oleh ${nama} 🏆`;
  }

  overlay.style.display = "flex";
  pauseTimer();
}

// tutup overlay manual
document.getElementById("closeOverlay").addEventListener("click", () => {
  document.getElementById("winnerOverlay").style.display = "none";
});

// saat halaman pertama kali dibuka
window.onload = () => {
  const namaMerah = localStorage.getItem("namaMerah");
  const namaBiru = localStorage.getItem("namaBiru");
  const durasi = parseInt(localStorage.getItem("durasiWaktu"));

  if (namaMerah) document.getElementById("judulMerah").textContent = namaMerah;
  if (namaBiru) document.getElementById("judulBiru").textContent = namaBiru;
  if (durasi) minutes = durasi;

  updateTimerDisplay();
};

// tombol kontrol utama
document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);

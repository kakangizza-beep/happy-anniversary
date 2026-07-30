// Mengambil elemen audio dan tombol musik dari HTML
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
let isPlaying = false;

// Fungsi untuk menyalakan & mematikan musik
function toggleMusic() {
    if (isPlaying) {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
        musicBtn.style.backgroundColor = "#d81b60";
    } else {
        music.play();
        musicBtn.innerHTML = "⏸️ Pause Music";
        musicBtn.style.backgroundColor = "#2e7d32"; // Berubah hijau saat diputar
    }
    isPlaying = !isPlaying;
}
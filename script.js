document.addEventListener('DOMContentLoaded', function () {

    // === Smooth Scroll ===
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function () {
            document.querySelector('.music-section')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // === Heart Toggle ===
    document.querySelectorAll('.heart-icon').forEach(icon => {
        icon.addEventListener('click', function () {
            this.textContent = this.textContent === '❤️' ? '💖' : '❤️';
        });
    });

    // === Story Item Hover ===
    document.querySelectorAll('.story-item').forEach(item => {
        item.addEventListener('mouseenter', () => item.style.transform = 'translateX(5px)');
        item.addEventListener('mouseleave', () => item.style.transform = 'translateX(0)');
    });


    // === Music Player Logic (Hanya 1 lagu yang bisa diputar) ===
    const playButtons = document.querySelectorAll('.play-btn');
    const audioPlayers = document.querySelectorAll('.audio-player');
    let currentlyPlaying = null;

    playButtons.forEach((btn, index) => {
        if (audioPlayers[index]) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const card = this.closest('.music-card');
                const audio = audioPlayers[index];

                // Jika lagu ini sedang diputar → pause
                if (currentlyPlaying === audio) {
                    audio.pause();
                    currentlyPlaying = null;
                    this.innerHTML = '▶️ Play';
                    card.style.boxShadow = '';
                    return;
                }

                // Jika ada lagu lain sedang diputar → hentikan dulu
                if (currentlyPlaying) {
                    currentlyPlaying.pause();
                    const prevBtn = currentlyPlaying.closest('.music-card').querySelector('.play-btn');
                    if (prevBtn) prevBtn.innerHTML = '▶️ Play';
                    currentlyPlaying.closest('.music-card').style.boxShadow = '';
                }

                // Putar lagu ini
                audio.play().catch(err => {
                    console.warn("Gagal memutar audio:", err);
                    alert("Browser tidak mengizinkan audio otomatis. Coba klik lagi!");
                });
                currentlyPlaying = audio;
                this.innerHTML = '⏸️ Pause';
                card.style.boxShadow = '0 0 20px rgba(255, 105, 180, 0.6)';

                // Reset saat selesai
                audio.onended = () => {
                    currentlyPlaying = null;
                    this.innerHTML = '▶️ Play';
                    card.style.boxShadow = '';
                };
            });
        }
    });

});
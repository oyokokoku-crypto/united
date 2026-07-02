// ===== スクロールリビール =====
const reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// ===== 背景動画の自動再生フォールバック =====
// モバイル省電力モードなどで autoplay がブロックされた場合、
// 最初のタップで再生を試みる（音声トラックなし・常時ミュート）
const video = document.querySelector('.bg-video video');
if (video) {
  video.muted = true; // 念のため強制ミュート
  const tryPlay = () => {
    video.play().catch(() => {});
    window.removeEventListener('touchstart', tryPlay);
    window.removeEventListener('click', tryPlay);
  };
  video.play().catch(() => {
    window.addEventListener('touchstart', tryPlay, { once: true });
    window.addEventListener('click', tryPlay, { once: true });
  });
}

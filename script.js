// Lightweight tilt for elements with data-tilt
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (y * 12).toFixed(2);
    const ry = (x * -12).toFixed(2);
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = '' });
});

// Floating neon blobs animation
let t = 0;
function animateBlobs(){
  t += 0.01;
  document.querySelectorAll('.blob-a, .blob-b').forEach((b,i) => {
    const dx = Math.sin(t + i) * 12;
    const dy = Math.cos(t + i*1.2) * 8;
    b.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  requestAnimationFrame(animateBlobs);
}
requestAnimationFrame(animateBlobs);

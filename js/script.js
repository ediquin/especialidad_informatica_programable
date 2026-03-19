function go(id, btn) {
  document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('slide-' + id).classList.add('active');
  btn.classList.add('active');
  document.getElementById('slide-' + id).scrollTop = 0;
}
function tCC(el) { el.classList.toggle('open'); }

function navigateSlides(direction) {
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const activeTab = document.querySelector('.tab.active');
  const index = tabs.indexOf(activeTab);
  
  if (direction === 1 && index < tabs.length - 1) {
    tabs[index + 1].click();
    tabs[index + 1].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  } else if (direction === -1 && index > 0) {
    tabs[index - 1].click();
    tabs[index - 1].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight') navigateSlides(1);
  if (e.key === 'ArrowLeft') navigateSlides(-1);
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', e => {
  // Ignorar deslizamiento si se está tocando la barra de pestañas o bloques de código horizontales
  if (e.target.closest('.topbar-tabs') || e.target.closest('.code') || e.target.closest('table')) return;
  
  touchEndX = e.changedTouches[0].screenX;
  if (touchEndX < touchStartX - 50) navigateSlides(1);   // Swipe Izquierda -> Siguiente
  if (touchEndX > touchStartX + 50) navigateSlides(-1);  // Swipe Derecha -> Anterior
});

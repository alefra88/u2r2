//comportamiento de barra de navegación
const nav = document.getElementById('navSecciones');
const contUni = document.getElementById('ContUni');

function scrollToSection(id) {
  const section = document.getElementById(id);
  section.scrollIntoView({ behavior: 'smooth' });
}

// Detecta el scroll y cambiar entre "normal" y "fixed"
window.addEventListener('scroll', () => {
  const contUniBottom = contUni.getBoundingClientRect().bottom;

  if (contUniBottom <= 0) {
    nav.classList.add('fixed'); // Se pega arriba
  } else {
    nav.classList.remove('fixed'); // Vuelve a modo normal
  }
});
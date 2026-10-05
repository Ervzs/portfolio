const track = document.querySelector('.carousel-track');
track.innerHTML = projects
  .map(
    (project, i) => `
      <article class="project-card">
        <img src="${project.image}" alt="${project.title} screenshot"${i ? ' loading="lazy"' : ''} />
        <div class="project-content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <ul class="tags">${project.tags.map((tag) => `<li>${tag}</li>`).join('')}</ul>
          <div class="project-links">${(project.links || [])
            .map(
              (link) =>
                `<a class="project-link" href="${link.href}"${link.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${link.label} &nearr;</a>`,
            )
            .join('')}</div>
        </div>
      </article>`,
  )
  .join('');
const slides = [...document.querySelectorAll('.project-card')];
const previous = document.querySelector('.previous');
const next = document.querySelector('.next');
const status = document.querySelector('.slide-status');
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  status.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}

previous.addEventListener('click', () => showSlide(currentSlide - 1));
next.addEventListener('click', () => showSlide(currentSlide + 1));
showSlide(0);

const carousel = document.querySelector('.carousel');
carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showSlide(currentSlide - 1);
  if (event.key === 'ArrowRight') showSlide(currentSlide + 1);
});
let swipeStart = null;
track.addEventListener('pointerdown', (event) => (swipeStart = event.clientX));
track.addEventListener('pointerup', (event) => {
  const dx = event.clientX - swipeStart;
  if (Math.abs(dx) > 50) showSlide(currentSlide + (dx < 0 ? 1 : -1));
});

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});
navigation.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
});
document.querySelector('#year').textContent = new Date().getFullYear();

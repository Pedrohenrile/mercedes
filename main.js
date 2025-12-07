// Menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('header nav ul');

menuToggle.addEventListener('click', () => {
    navUl.classList.toggle('show');
});


function nextSlide() {
  index++;
  if(index >= slideCount) index = 0;
  slides.style.transform = `translateX(${-index * 100}%)`;
}

setInterval(nextSlide, 3000);


// --- ANIMAÇÕES AO ROLAR (reveals) ---
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .card');

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


// reveal simples (se já não tiver)
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .card');

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) el.classList.add('active');
  });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


/* ===== Hover 3D suave nos cards ===== */
document.querySelectorAll(".tec-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;

    card.style.transform = `rotateX(${-(y/20)}deg) rotateY(${x/20}deg) translateY(-6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});


const track = document.querySelector('.carousel-track');
const images = Array.from(track.children);

let index = 0;

/* Criar indicadores */
const indicatorsContainer = document.querySelector('.indicators');
images.forEach((_, i) => {
    const dot = document.createElement('div');
    if (i === 0) dot.classList.add('active');
    indicatorsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.indicators div');

/* Função mudar slide */
function showSlide(i) {
    index = (i + images.length) % images.length;
    track.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

/* Botões */
document.querySelector('.prev').onclick = () => showSlide(index - 1);
document.querySelector('.next').onclick = () => showSlide(index + 1);

/* Auto-play */
setInterval(() => {
    showSlide(index + 1);
}, 3000);

/* Fullscreen */
const fullscreen = document.getElementById("fullscreenViewer");
const fullImg = document.getElementById("fullImg");

images.forEach(img => {
    img.onclick = () => {
        fullscreen.style.display = "flex";
        fullImg.src = img.src;
    };
});

document.querySelector(".close").onclick = () => {
    fullscreen.style.display = "none";
};






// --- SLIDER AUTOMÁTICO ---
let fotoAtual = 0;
const slides = document.querySelectorAll(".slider-auto img");

function trocarSlide() {
    slides[fotoAtual].classList.remove("slide-ativo");
    fotoAtual = (fotoAtual + 1) % slides.length;
    slides[fotoAtual].classList.add("slide-ativo");
}

setInterval(trocarSlide, 3000);
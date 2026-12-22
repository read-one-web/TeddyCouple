
const intro = document.getElementById("intro");
const siteWrapper = document.getElementById("siteWrapper");
const enterBtn = document.getElementById("enterBtn");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const messageModal = document.getElementById("messageModal");
const openMessage = document.getElementById("openMessage");
const closeMessage = document.getElementById("closeMessage");
const modalBackdrop = document.getElementById("modalBackdrop");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

// intro screen

enterBtn.addEventListener("click", () => {
  intro.classList.add("hide");
  siteWrapper.classList.add("visible");

  setTimeout(() => {
    intro.style.display = "none";
  }, 850);
});

// mobile navigation

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// reveal animation

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// active navigation

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navigationLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// message modal

function showMessage() {
  messageModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function hideMessage() {
  messageModal.classList.remove("active");
  document.body.style.overflow = "";
}

openMessage.addEventListener("click", showMessage);
closeMessage.addEventListener("click", hideMessage);
modalBackdrop.addEventListener("click", hideMessage);

// image lightbox

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const imagePath = item.getAttribute("data-image");

    lightboxImage.src = imagePath;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function hideLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

closeLightbox.addEventListener("click", hideLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    hideLightbox();
  }
});

// keyboard controls

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    hideMessage();
    hideLightbox();
    navLinks.classList.remove("open");
  }
});

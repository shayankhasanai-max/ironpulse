const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const counter = entry.target;
      const target = Number(counter.getAttribute("data-target")) || 0;
      const duration = 1400;
      let startTime = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        counter.textContent = `${value}+`;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          counter.textContent = `${target}+`;
        }
      };

      requestAnimationFrame(animate);
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const parallaxItems = document.querySelectorAll(".parallax");
const heroMedia = document.querySelector(".hero-media video");

const applyParallax = () => {
  const y = window.scrollY;

  parallaxItems.forEach((item) => {
    item.style.transform = `translateY(${Math.min(y * 0.08, 24)}px)`;
  });

  if (heroMedia) {
    heroMedia.style.transform = `translateY(${y * 0.16}px) scale(1.08)`;
  }
};

window.addEventListener("scroll", applyParallax, { passive: true });
applyParallax();

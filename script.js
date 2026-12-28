// Replace these paths with your own local photographs. Each image appears once.
const PHOTOS = {
  hero: "images/1000244310.jpg",
  portrait: "images/1000286212(1).jpg",
  memoryOne: "images/1000244364.jpg",
  memoryTwo: "images/1000277669(1).jpg",
  memoryThree: "images/1000277671(1).jpg",
  finale: "images/anna-6.jpg"
};

const intro = document.querySelector("#intro");
const experience = document.querySelector("#experience");
const openButton = document.querySelector("#open-surprise");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function installPhotos() {
  document.querySelectorAll("img[data-photo]").forEach((image) => {
    const source = PHOTOS[image.dataset.photo];
    if (!source) {
      throw new Error(`No image configured for "${image.dataset.photo}".`);
    }

    // If a photo file is missing, hide its frame so Anna never sees a gap.
    image.addEventListener("error", () => {
      const frame = image.closest(".photo-frame");
      if (frame) frame.hidden = true;
    }, { once: true });
    image.src = source;
  });
}

function openSurprise() {
  if (intro.classList.contains("is-opening")) return;
  intro.classList.add("is-opening");
  experience.classList.add("is-visible");
  experience.setAttribute("aria-hidden", "false");
  setupReveal();
  window.setTimeout(() => {
    intro.hidden = true;
    document.body.classList.remove("is-locked");
    document.querySelector("#home").focus({ preventScroll: true });
  }, reducedMotion ? 0 : 1050);
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in-view");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => observer.observe(item));
}

function setupCards() {
  document.querySelectorAll(".reason-card").forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });
}

const messages = [
  "You're stuck with me, Lasty. No refunds. 😂♥",
  "You're my favourite human. It's not even close.",
  "Do you know how dangerously beautiful you are?",
  "I hope you never forget how special you are to me.",
  "Sending you unlimited virtual kisses. Consider yourself warned.",
  "Mama Trevor, you make my heart do the silliest things.",
  "If smiles were currency, yours would make you a billionaire."
];
let previousMessage = -1;

function makeHearts(container, count = 9) {
  for (let index = 0; index < count; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = index % 3 === 0 ? "♥" : "♡";
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.setProperty("--drift", `${Math.round(Math.random() * 140 - 70)}px`);
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    container.append(heart);
    window.setTimeout(() => heart.remove(), 3400);
  }
}

function setupPlayfulness() {
  const button = document.querySelector("#message-button");
  const output = document.querySelector("#playful-message");
  const layer = document.querySelector("#celebration-layer");
  button.addEventListener("click", () => {
    let next;
    do {
      next = Math.floor(Math.random() * messages.length);
    } while (next === previousMessage && messages.length > 1);
    previousMessage = next;
    output.textContent = messages[next];
    makeHearts(layer);
  });
}

function setupKiss() {
  const button = document.querySelector("#kiss-button");
  const output = document.querySelector("#kiss-response");
  const petals = document.querySelector("#petal-layer");
  button.addEventListener("click", () => {
    output.textContent = "Kiss successfully received. Sending a million back! ♥";
    makeHearts(petals, 22);
    for (let index = 0; index < 26; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${3 + Math.random() * 4}s`;
      petal.style.animationDelay = `${Math.random() * 1.2}s`;
      petal.style.setProperty("--sway", `${Math.round(Math.random() * 180 - 90)}px`);
      petals.append(petal);
      window.setTimeout(() => petal.remove(), 8500);
    }
    for (let index = 0; index < 18; index += 1) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = "♥";
      heart.style.setProperty("--x", `${Math.round(Math.random() * 420 - 210)}px`);
      heart.style.setProperty("--y", `${Math.round(Math.random() * 340 - 170)}px`);
      heart.style.setProperty("--turn", `${Math.round(Math.random() * 70 - 35)}deg`);
      petals.append(heart);
      window.setTimeout(() => heart.remove(), 1500);
    }
  });
}

// Tap (or press Enter on) a photo to see it full screen.
function setupLightbox() {
  const box = document.querySelector("#lightbox");
  if (!box.showModal) return;
  const big = box.querySelector("img");
  document.querySelectorAll("img[data-photo]").forEach((image) => {
    const frame = image.parentElement;
    frame.tabIndex = 0;
    frame.setAttribute("role", "button");
    frame.setAttribute("aria-label", `View photo: ${image.alt}`);
    const open = () => {
      big.src = image.src;
      big.alt = image.alt;
      box.showModal();
    };
    frame.addEventListener("click", open);
    frame.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      open();
    });
  });
  box.addEventListener("click", () => box.close());
}

// A little reward once every reason card has been turned.
function setupCardReward() {
  const cards = [...document.querySelectorAll(".reason-card")];
  const output = document.querySelector("#cards-complete");
  const seen = new Set();
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      seen.add(card);
      if (seen.size === cards.length) output.textContent = "You found all five ♥";
    });
  });
}

// Petals fall once, the first time she reaches the end.
function setupFinalePetals() {
  if (reducedMotion || !("IntersectionObserver" in window)) return;
  const layer = document.querySelector("#petal-layer");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || intro.hidden === false) return;
    observer.disconnect();
    for (let index = 0; index < 20; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${4 + Math.random() * 4}s`;
      petal.style.animationDelay = `${Math.random() * 2}s`;
      petal.style.setProperty("--sway", `${Math.round(Math.random() * 180 - 90)}px`);
      layer.append(petal);
      window.setTimeout(() => petal.remove(), 10500);
    }
  }, { threshold: 0.35 });
  observer.observe(document.querySelector("#finale"));
}

installPhotos();
setupLightbox();
setupCardReward();
setupFinalePetals();
setupCards();
setupPlayfulness();
setupKiss();
openButton.addEventListener("click", openSurprise);

// Card positions for the fanned layout.
document.querySelectorAll(".reason-card").forEach((card, index) => card.style.setProperty("--i", index));

// Tap anywhere in the night sky to leave a heart.
document.querySelector("#finale").addEventListener("click", (event) => {
  if (event.target.closest("button, figure")) return;
  const section = event.currentTarget;
  const box = section.getBoundingClientRect();
  const heart = document.createElement("span");
  heart.className = "tap-heart";
  heart.textContent = "♥";
  heart.style.left = `${event.clientX - box.left}px`;
  heart.style.top = `${event.clientY - box.top}px`;
  section.append(heart);
  window.setTimeout(() => heart.remove(), 1400);
});

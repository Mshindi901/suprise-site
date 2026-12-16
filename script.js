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

    image.src = source;
    image.addEventListener("error", () => {
      const frame = image.closest(".photo-frame__image");
      if (!frame || frame.classList.contains("is-missing")) return;
      frame.classList.add("is-missing");
      image.remove();
      const note = document.createElement("p");
      note.className = "missing-note";
      note.textContent = "A place for one more favourite memory.";
      const hint = document.createElement("span");
      hint.textContent = `Add ${source} to complete this picture`;
      note.append(hint);
      frame.append(note);
    }, { once: true });
  });
}

function openSurprise() {
  if (intro.classList.contains("is-opening")) return;
  intro.classList.add("is-opening");
  experience.classList.add("is-visible");
  experience.setAttribute("aria-hidden", "false");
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

installPhotos();
setupReveal();
setupCards();
setupPlayfulness();
setupKiss();
openButton.addEventListener("click", openSurprise);

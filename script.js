const stage = document.querySelector("#stage");
const pages = [...document.querySelectorAll(".page")];
const bars = document.querySelector("#bars");
const back = document.querySelector("#back");
const forward = document.querySelector("#forward");
let current = 0;

pages.slice(1).forEach(() => bars.append(document.createElement("i")));

function show(index) {
  current = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => {
    page.classList.toggle("on", i === current);
    page.inert = i !== current;
  });
  [...bars.children].forEach((bar, i) => bar.classList.toggle("done", i < current));
  stage.classList.toggle("at-start", current === 0);
  forward.disabled = current === pages.length - 1;
  pages[current].scrollTop = 0;
}

function hearts(count) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.left = `${5 + Math.random() * 85}%`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    stage.append(heart);
    setTimeout(() => heart.remove(), 3600);
  }
}

// Tap the right side to go on and the left side to go back.
let swiped = false;
let startX = 0;
stage.addEventListener("pointerdown", (event) => { startX = event.clientX; swiped = false; });
stage.addEventListener("pointerup", (event) => {
  const moved = event.clientX - startX;
  if (current > 0 && Math.abs(moved) > 50) {
    swiped = true;
    show(current + (moved < 0 ? 1 : -1));
  }
});
stage.addEventListener("click", (event) => {
  if (swiped || current === 0 || event.target.closest("button, details")) return;
  const box = stage.getBoundingClientRect();
  show(current + (event.clientX - box.left < box.width / 3 ? -1 : 1));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") show(current + 1);
  if (event.key === "ArrowLeft") show(current - 1);
});
document.querySelector("[data-next]").addEventListener("click", () => { show(1); hearts(10); });
back.addEventListener("click", () => show(current - 1));
forward.addEventListener("click", () => show(current + 1));
document.querySelector("#restart").addEventListener("click", () => show(0));

const messages = [
  "You're stuck with me, Lasty. No refunds. 😂♥",
  "You're my favourite human. It's not even close.",
  "Do you know how dangerously beautiful you are?",
  "I hope you never forget how special you are to me.",
  "Sending you unlimited virtual kisses. Consider yourself warned.",
  "Mama Trevor, you make my heart do the silliest things.",
  "If smiles were currency, yours would make you a billionaire."
];
let next = 0;
document.querySelector("#tell").addEventListener("click", () => {
  document.querySelector("#message").textContent = messages[next];
  next = (next + 1) % messages.length;
  hearts(6);
});
document.querySelector("#kiss").addEventListener("click", () => {
  document.querySelector("#kissed").textContent = "Kiss successfully received. Sending a million back! ♥";
  hearts(30);
});

show(0);

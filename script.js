const form = document.getElementById("name-form");
const nameInput = document.getElementById("name");
const ask = document.getElementById("ask");
const message = document.getElementById("message");
const loveText = document.getElementById("love-text");
const reset = document.getElementById("reset");
const hearts = document.querySelector(".hearts");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity("Please enter your name.");
    nameInput.reportValidity();
    return;
  }
  loveText.textContent = "I Love You " + name + " ❤️";
  ask.hidden = true;
  message.hidden = false;
  reset.focus();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 18; i++) {
      const heart = document.createElement("span");
      heart.className = "floating";
      heart.textContent = "♥";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.fontSize = 16 + Math.random() * 24 + "px";
      heart.style.animationDelay = Math.random() * 2 + "s";
      heart.addEventListener("animationend", () => heart.remove(), { once: true });
      hearts.appendChild(heart);
    }
  }
});
nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
reset.addEventListener("click", () => {
  form.reset();
  nameInput.setCustomValidity("");
  message.hidden = true;
  ask.hidden = false;
  hearts.replaceChildren();
  nameInput.focus();
});

const sizes = ["S", "M", "L", "XL"];
const colors = ["Black", "White", "Red", "Blue", "Green"];

const cards = [...document.querySelectorAll(".offer-card")];
const totalEl = document.getElementById("totalPrice");
const freeEl = document.getElementById("freeDelivery");

function money(n) {
  return `$${Number(n).toFixed(2)} USD`;
}

function renderVariants(card) {
  const units = Number(card.dataset.units);
  const box = card.querySelector(".variants");
  box.innerHTML = "";
  for (let i = 1; i <= units; i++) {
    const row = document.createElement("div");
    row.className = "variant-row";

    const idx = document.createElement("div");
    idx.className = "idx";
    idx.textContent = `#${i}`;

    const sizeWrap = document.createElement("div");
    const sizeLabel = document.createElement("label");
    sizeLabel.textContent = "Size";
    const sizeSel = document.createElement("select");
    sizeSel.className = "select";
    sizes.forEach((s) => {
      const o = document.createElement("option");
      o.value = s;
      o.textContent = s;
      sizeSel.appendChild(o);
    });
    sizeWrap.appendChild(sizeLabel);
    sizeWrap.appendChild(sizeSel);

    const colorWrap = document.createElement("div");
    const colorLabel = document.createElement("label");
    colorLabel.textContent = "Colour";
    const colorSel = document.createElement("select");
    colorSel.className = "select";
    colors.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      colorSel.appendChild(o);
    });
    colorWrap.appendChild(colorLabel);
    colorWrap.appendChild(colorSel);

    row.appendChild(idx);
    row.appendChild(sizeWrap);
    row.appendChild(colorWrap);
    box.appendChild(row);
  }
  box.setAttribute("aria-hidden", "false");
}

function clearVariants(card) {
  const box = card.querySelector(".variants");
  box.innerHTML = "";
  box.setAttribute("aria-hidden", "true");
}

function selectCard(card) {
  cards.forEach((c) => {
    c.classList.remove("selected");
    clearVariants(c);
    const r = c.querySelector('input[type="radio"]');
    r.checked = false;
  });
  card.classList.add("selected");
  card.querySelector('input[type="radio"]').checked = true;

  renderVariants(card);

  const sum = Number(card.dataset.final);
  totalEl.textContent = money(sum);
  freeEl.style.visibility =
    Number(card.dataset.units) >= 2 ? "visible" : "hidden";
}

// init default (the one with checked radio or first)
selectCard(
  document.querySelector(".offer-card input:checked")?.closest(".offer-card") ||
    cards[0]
);

// click handling (keep selects usable)
cards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.tagName === "SELECT") return;
    selectCard(card);
  });
});

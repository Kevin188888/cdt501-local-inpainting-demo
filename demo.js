const layout = document.querySelector("#layout");
const split = document.querySelector("#split");
const display = document.querySelector("#display");
const background = document.querySelector("#background");
const overlay = document.querySelector("#overlay");
const sliderControls = document.querySelector("#slider-controls");
const detail = document.querySelector("#detail");
const buttons = [...document.querySelectorAll("[data-view]")];
let view = "comparison";

const cropCounts = {compact: 1, clustered: 1, distributed: 64};
const descriptions = {
  comparison: "Locally repaired synthetic landscape",
  crops: "Damaged synthetic landscape with the inpainting crop boxes marked in cyan",
  changes: "Change map showing differences between the damaged and repaired images",
};

function render() {
  const base = `images/${layout.value}-`;
  const comparing = view === "comparison";
  background.src = base + (comparing ? "repaired.webp" : `${view}.webp`);
  background.alt = descriptions[view];
  if (comparing) overlay.src = base + "damaged.webp";
  overlay.hidden = !comparing;
  sliderControls.hidden = !comparing;
  const count = cropCounts[layout.value];
  detail.textContent = `576 damaged pixels · ${count} crop ${count === 1 ? "box" : "boxes"} · 0 differing pixels compared with full-image repair`;
  for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
}

layout.addEventListener("change", render);
split.addEventListener("input", () => display.style.setProperty("--split", `${split.value}%`));
for (const button of buttons) {
  button.addEventListener("click", () => {
    view = button.dataset.view;
    render();
  });
}
render();

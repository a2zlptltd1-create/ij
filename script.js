// ---------------------------------------------------
// Interactive automation pipeline: clicking a node
// animates a "packet" flowing along the wire to it and
// swaps in a short caption describing what runs there.
// ---------------------------------------------------

const CAPTIONS = [
  "The instant an order lands, the automation chain starts — no one has to click a thing.",
  "Stock counts update everywhere at once, so the same item can't be sold twice.",
  "Confirmation and shipping emails go out on their own, timed to each status change.",
  "A shipping label is generated and handed to the carrier without a manual print run.",
];

const nodes = document.querySelectorAll(".node");
const wires = document.querySelectorAll(".wire");
const packets = document.querySelectorAll(".packet");
const caption = document.getElementById("pipelineCaption");

function clearActive() {
  nodes.forEach((n) => n.classList.remove("active"));
}

function flowTo(index) {
  packets.forEach((p, i) => {
    p.classList.remove("flowing");
    if (i < index) {
      void p.offsetWidth;
      p.classList.add("flowing");
    }
  });
}

function selectNode(el) {
  clearActive();
  el.classList.add("active");

  const index = Number(el.dataset.node);
  flowTo(index);
  caption.textContent = CAPTIONS[index] || "";
}

nodes.forEach((node) => {
  node.addEventListener("click", () => selectNode(node));
  node.setAttribute("tabindex", "0");
  node.setAttribute("role", "button");
  node.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectNode(node);
    }
  });
});

window.addEventListener("load", () => {
  setTimeout(() => selectNode(nodes[nodes.length - 1]), 700);
});

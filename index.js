let count = 0;
let flavor_text = document.getElementById("youre_seen");
let flavor_text_potentials = [
  "I see you",
  "Stop doing that!",
  "I'm being serious there is nothing there for you...",
  "Alright bro, that's enough",
  "Fine, click it one more time ig",
];
emphasisElement = document.querySelector(".underline");

emphasisElement.addEventListener("mouseenter", () => {
  emphasisElement.style.fontSize = "50px";
  emphasisElement.style.color = "red";
  emphasisElement.style.borderColor = "red";
});

emphasisElement.addEventListener("mouseleave", () => {
  emphasisElement.style.fontSize = "40px";
  emphasisElement.style.color = "white";
  emphasisElement.style.borderColor = "white";
});

function trick(destination = "/whaaaat/") {
  count += 1;
  if (count !== 5) {
    flavor_text.innerText = flavor_text_potentials[count];
  }
  if (count === 5) {
    window.location.href = destination;
  }
}

function not_trick(destination = "/real/") {
  count += 1;
  if (count !== 5) {
    flavor_text.innerText = flavor_text_potentials[count];
  }
  if (count === 5) {
    window.location.href = destination;
  }
}

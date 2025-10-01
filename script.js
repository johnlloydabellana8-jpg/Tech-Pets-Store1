document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Tech Pets Store website loaded successfully!");

  // Example: Simple alert on click
  const productCards = document.querySelectorAll(".card");
  productCards.forEach(card => {
    card.addEventListener("click", () => {
      alert(`You clicked on: ${card.querySelector("h3").textContent}`);
    });
  });
});

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

const quoteBtn = document.getElementById("quote-btn");
const quoteDisplay = document.getElementById("quote-display");

quoteBtn.addEventListener("click", () => {
  quoteDisplay.textContent = "Loading...";

  fetch("https://dummyjson.com/quotes/random")
    .then(res => res.json())
    .then(data => {
      quoteDisplay.textContent = `"${data.quote}" — ${data.author}`;
    })
    .catch(() => {
      quoteDisplay.textContent = "Could not load quote. Please try again.";
    });
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
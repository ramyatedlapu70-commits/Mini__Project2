const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");
const newQuoteBtn = document.getElementById("new-quote");
const form = document.getElementById("quote-form");
async function getQuote() {
  const response = await fetch("http://localhost:5000/quotes/random");
  const data = await response.json();
  if (data) {
    quoteText.textContent = `“${data.text}”`;
    quoteAuthor.textContent = `— ${data.author}`;
  } else {
    quoteText.textContent = "No quotes found. Please add one!";
    quoteAuthor.textContent = "";
  }
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = document.getElementById("input-quote-text").value;
  const author = document.getElementById("input-quote-author").value;
  await fetch("http://localhost:5000/quotes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, author }),
  });
  alert("Quote submitted!");
  form.reset();
});
newQuoteBtn.addEventListener("click", getQuote);
getQuote();

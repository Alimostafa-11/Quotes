const quotes = [
  {
    quote: "“So many books, so little time.”",
    author: "― Frank Zappa",
  },
  {
    quote:
      "“In three words I can sum up everything I've learned about life: it goes on.”",
    author: "― Robert Frost",
  },
  {
    quote: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero",
  },
  {
    quote: "“You only live once, but if you do it right, once is enough.”",
    author: "― Mae West",
  },
  {
    quote: "“Be the change that you wish to see in the world.”",
    author: "― Mahatma Gandhi",
  },
];

var index = 0;
var totalQuotes = quotes.length;
function generateQuote() {
  if (index >= totalQuotes) {
    index = 0;
  }
  document.getElementById("quote").innerText = quotes[index].quote;
  index++;
  document.getElementById("authorQuote").innerText = quotes[index].author;
  index++;
}

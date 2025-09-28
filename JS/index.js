const quotes = [
  {
    quote: "لا تَنظُروا إلى صيامِ أحَدٍ ولا صلاتِه، ولكِنِ انظُروا إلى صِدقِ حَديثِه إذا حدَّث، وأمانتِه إذا ائتُمِن، ووَرَعِه إذا أشفى.",
    author: "عُمَرَ بنِ الخَطَّابِ رَضِيَ اللهُ عنه"
  },
  {
    quote: ".من كثر كلامه كثر سقطه",
    author: "عمر بن الخطاب رضي الله عنه"
  },
  {
    quote: ".حسن الظنّ باللّه ألا ترجو إلا اللّه، ولا تخاف إلا ذنبك",
    author: "عليّ بن أبي طالب رضي الله عنه"
  },
  {
    quote: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero"
  },
  {
    quote: ".أرفع الناس قدرًا من لا يرى قدره، وأكثرهم فضلاً من لا يرى فضله",
    author: "الشافعي "
  },
  {
    quote: "If you tell the truth, you don't have to remember anything.",
    author: "Mark Twain"
  }
];

const btn = document.getElementById("btn");
const quote = document.getElementById("quote");
const author = document.getElementById("author");

var lastIndex = -1; 

btn.addEventListener("click", () => {
  var randomIndex;
  
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  quote.textContent = quotes[randomIndex].quote;
  author.textContent = `- ${quotes[randomIndex].author}`;
});

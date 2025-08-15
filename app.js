const express = require("express");
const path = require("path");
const twig = require("twig");
const app = express();

// View engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "twig");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Meyveler
const fruits = [
  { name: "apple", weight: 5 },
  { name: "apricot", weight: 6 },
  { name: "strawberry", weight: 6 },
  { name: "banana", weight: 4 },
  { name: "big_win", weight: 1 },
  { name: "cherry", weight: 5},
  { name: "grapes", weight:5 },
  { name: "lemon", weight: 5 },
  { name: "lucky_seven", weight: 2},
  { name: "orange", weight: 5 },
  { name: "watermelon", weight: 5},
  { name: "pear", weight: 5 }
];

// Pool oluşturma (her meyve objesi dönüyor)
function createPool(fruits) {
  const pool = [];
  fruits.forEach(fruit => {
    for (let i = 0; i < fruit.weight; i++) {
      pool.push({
        name: fruit.name,
        img: `/items/${fruit.name}.png`
      });
    }
  });
  return pool;
}

// Kasa açma fonksiyonu
function openCase() {
  const pool = createPool(fruits);
  const animationList = [];

  // Kazananı ağırlığa göre seç
  const totalWeight = fruits.reduce((sum, fruit) => sum + fruit.weight, 0);
  let random = Math.random() * totalWeight;

  const selectedFruit = fruits.reduce((selected, fruit) => {
    if (selected) return selected;
    random -= fruit.weight;
    if (random <= 0) return fruit;
    return null;
  }, null);

  // 50 öğe oluştur, kazanan meyve kesin olarak winnerIndex’te
  const winnerIndex = 30;
  for (let i = 0; i < 50; i++) {
    if (i === winnerIndex) {
      animationList.push({
        name: selectedFruit.name,
        img: `/items/${selectedFruit.name}.png`
      });
    } else {
      const randomFruit = fruits[Math.floor(Math.random() * fruits.length)];
      animationList.push({
        name: randomFruit.name,
        img: `/items/${randomFruit.name}.png`
      });
    }
  }

  return { animationList, winner: selectedFruit, winnerIndex };
}

// Ana sayfa
app.get("/", (req, res) => {
  const { animationList, winner, winnerIndex } = openCase();
  res.render("index", { animationList, winner, winnerIndex });
});

// Ajax endpoint yeni kasa açmak için
app.get("/open", (req, res) => {
  const { animationList, winner, winnerIndex } = openCase();
  res.json({ animationList, winner, winnerIndex });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`📍 URL: http://localhost:${PORT}`);
});

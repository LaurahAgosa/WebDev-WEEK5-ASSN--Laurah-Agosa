//  JavaScript Assignment - Fruit Fun
// Covers variables, conditionals, functions, loops, and DOM interactions

//  Part 1: Variables & Conditionals
let fruits = ["Apple", "Banana", "Orange"]; // Initial fruit basket

// Example of a conditional
let favoriteFruit = "Apple";
if (fruits.includes(favoriteFruit)) {
  console.log(favoriteFruit + " is in the basket!");
} else {
  console.log(favoriteFruit + " is not in the basket.");
}

// Part 2: Functions
// Function 1: Add a fruit
function addFruit(fruitName) {
  if (fruitName) {
    fruits.push(fruitName);
    displayFruits(); // Update the DOM
  } else {
    alert("Please enter a fruit name!");
  }
}

// Function 2: Count fruits
function countFruits() {
  return fruits.length;
}

//  Part 3: Loops
// Function using a loop to display fruits in the list
function displayFruits() {
  const fruitList = document.getElementById("fruitList");
  fruitList.innerHTML = ""; // Clear before re-adding

  // Using a for loop
  for (let i = 0; i < fruits.length; i++) {
    let li = document.createElement("li");
    li.textContent = fruits[i];
    fruitList.appendChild(li);
  }
}

// Example of a while loop (countdown demo)
function countdown(n) {
  while (n > 0) {
    console.log("Countdown: " + n);
    n--;
  }
  console.log("Go!");
}
countdown(3); // Just to show repetition

//  Part 4: DOM Manipulation
document.getElementById("addFruitBtn").addEventListener("click", function () {
  let fruitInput = document.getElementById("fruitInput").value;
  addFruit(fruitInput);
  document.getElementById("fruitInput").value = ""; // Clear input
});

document.getElementById("countFruitBtn").addEventListener("click", function () {
  let count = countFruits();
  document.getElementById("fruitCount").textContent = "Total fruits: " + count;
});

// Initial display of fruits
displayFruits();


 // reading.js - a week of reading

let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  if (day === 4) {
    console.log("Day 4 is a rest day");
    continue;
  }

  sum += pages;

  if (pages > 13) {
    bigDays++;
  }

  console.log("Day:", day, "Pages:", pages);
}

let average = sum / 6;

console.log("Total pages:", sum);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages:", average);

// 200-page book, reading 15 pages per day

let bookPages = 0;
let days = 0;

while (bookPages < 200) {
  bookPages += 15;
  days++;
}

console.log("Days to finish the book:", days);

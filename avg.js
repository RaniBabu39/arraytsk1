let numArray = [30, 10, 15, 40, 60];

let sum = 0;
for (let i = 0; i < numArray.length; i++) {
  sum += numArray[i];
}

let avg = sum / numArray.length;
console.log("Average is " + avg);

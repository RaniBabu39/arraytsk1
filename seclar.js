numArray = [30, 10, 15, 40, 60];

let largest = 0;
let secondLargest = 0;

for (let i = 0; i < numArray.length; i++) {
  if (numArray[i] > largest) {
    secondLargest = largest;
    largest = numArray[i];
  } else if (numArray[i] > secondLargest) {
    secondLargest = numArray[i];
  }
}

console.log("Second largest is " + secondLargest);

function randint(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Example usage:
console.log(randint(50, 100)); // Returns a random integer from 1 to 10
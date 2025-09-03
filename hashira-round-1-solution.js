const readline = require('readline');

// Function to convert string number in base 2-16 to decimal BigInt (handles very large numbers)
function convertToDecimalBigInt(numberStr, base) {
  const digits = '0123456789abcdef';
  base = Number(base);
  let result = 0n;

  // Convert string to lowercase to handle any uppercase hex digits
  const num = numberStr.toLowerCase();

  for (let char of num) {
    const digitValue = BigInt(digits.indexOf(char));
    if (digitValue === -1n || digitValue >= BigInt(base)) {
      throw new Error(`Invalid digit '${char}' for base ${base}`);
    }
    result = result * BigInt(base) + digitValue;
  }
  return result;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});



let inputData = '';

rl.on('line', (line) => {
  inputData += line;
});

rl.on('close', () => {
  try {
    const data = JSON.parse(inputData);

    // Extract keys n and k
    const n = data.keys.n;
    const k = data.keys.k;

    // Collect decimal values
    const decimalValues = [];

    for (const key in data) {
      if (key === "keys") continue; // skip keys object
      const entry = data[key];
      if (entry && entry.base && entry.value) {
        try {
          const decimalValue = convertToDecimalBigInt(entry.value, entry.base);
          decimalValues.push(decimalValue);
        } catch (e) {
          console.warn(`Error parsing value at key ${key}: ${e.message}`);
        }
      }
    }

    let product = 1n;
    for (const val of decimalValues) {
      product *= val;
    }

    if (n % 2 === 1) {
      product = product * -1n;
    }

    console.log("Product:", product.toString());

  } catch (err) {
    console.error("Failed to parse JSON input:", err.message);
  }
});

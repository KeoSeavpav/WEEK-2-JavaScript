const readline = require("readline");

function sumArray(arr) {
    let sum = 0;
    for (let x = 0; x < arr.length; x++) {
        sum += arr[x];
    }
    return sum;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your array (comma separated): ", function(answer) {

    let arr = answer.split(",").map(Number);

   
    let total = sumArray(arr);

    console.log("SumArray is: " + total);
    rl.close();
});

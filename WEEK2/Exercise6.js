const readline = require("readline");

function lastElement(arr) {
    if (arr.length === 0) {
        return null;
    } else {
        return arr[arr.length - 1];
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your array (comma separated): ", function(answer) {

    let arr = answer.split(",").map(item => item.trim()); 
    console.log("The last element is: " + lastElement(arr));
    rl.close();
});

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const greet = (name) => {
    return "Hey " + name;
};

rl.question("Enter name: ", (name) => {
    console.log(greet(name));
    rl.close();
});

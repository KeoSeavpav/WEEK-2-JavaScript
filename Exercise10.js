const readline = require("readline");
 const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
const Squre = (num) =>{
    return num*num;
}
   
    rl.question("Enter your num: ", function(answer) {
    let num = Number(answer);
    console.log("Square of this number is: " +Squre(num) );
    rl.close();
});

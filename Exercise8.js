const readline = require("readline");


function returnDay(num){
    if(num<1 || num >7){
        return null;
    }else{
        let Day = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
        return Day[num-1];

        }
    }
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    rl.question("Enter your num: ", function(answer) {
    let num = Number(answer);
    console.log("The day is: " + returnDay(num));
    rl.close();
});
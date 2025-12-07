let gameNum = 25;

let userNum = prompt("Guess Number");

while (gameNum != userNum) {
    userNum = prompt("Wrong Number, Guess Again");
}

console.log("Correct");
alert("Correct!");

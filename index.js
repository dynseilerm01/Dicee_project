// Generate random dice from 1 to 6
function getNewDice() {
    let roll = 1 + Math.floor(Math.random() * 6);
    return roll;
}


const dices = [
    {id:1, image:"assets/dice1.png"},
    {id:2, image:"assets/dice2.png"},
    {id:3, image:"assets/dice3.png"},
    {id:4, image:"assets/dice4.png"},
    {id:5, image:"assets/dice5.png"},
    {id:6, image:"assets/dice6.png"},
];

// Dice game function
function roll() {
    let player_1 = getNewDice();
    let diceImg1 = dices[player_1 - 1];


    let player_2 = getNewDice();
    let diceImg2 = dices[player_2 - 1];

    console.log(player_1, player_2)
    if (player_1 > player_2) {
        return document.querySelector(".start").textContent = "🚩 Player 1 wins !",
        document.querySelector("#img1").src = diceImg1.image,
        document.querySelector("#img2").src = diceImg2.image;
    } 
    else if (player_1 === player_2) {
        return document.querySelector(".start").textContent = "It's a draw !",
        document.querySelector("#img1").src = diceImg1.image,
        document.querySelector("#img2").src = diceImg2.image;
    } 
    else {
        return document.querySelector(".start").textContent = "Player 2 wins 🚩!",
        document.querySelector("#img1").src = diceImg1.image,
        document.querySelector("#img2").src = diceImg2.image;
    }
} 


// click to activate the funbction "winner"
document.querySelector("#btn").addEventListener("click", roll);

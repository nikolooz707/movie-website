const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click" , () => {
    document.body.classList.toggle('dark');
});
let randomNumber = Math.floor(Math.random() * 10) + 1;
let attempt = 0;

const checkBtn = document.getElementById("checkBtn");
const restartBtn= document.getElementById("restartBtn");
const guessInput =document.getElementById("guessInput");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

checkBtn.addEventListener("click", function () {
    let UserGuess = Number(guessInput.value);
    attempts++;

    if (!UserGuess) {
        message.innerText = "Please enter a number!";
        return;
    }

    if (UserGuess ===randomNumber) {
        message.innerText = "🎉 Correct! You guessed it!";
        message.style.color = "green";
    }

    else if(UserGuess > randomNumber) {
        message.innerText = "📈 Too high!";
        message.style.color = "red";
    }

    else if(UserGuess < randomNumber){
        message.innerText = "📉 Too low!";
        message.style.color = "red";
    }

    attemptsText.innerText = "attempts: " + attempts;
    guessInput.value = "";
});

restartBtn.addEventListener("click", function (){
    randomNumber = Math.floor(Math.random () * 10) + 1;
    attempts = 0;
    message.innerText = "";
    attemptsText.innerText = "";
    guessInput.value = "";
})
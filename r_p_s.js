let rock = document.querySelector(".rock");
let paper = document.querySelector(".paper");
let scissors = document.querySelector(".scissors");
let your_score = 0;
let computer_score = 0;
let text = document.querySelector(".status-text");
let user_score = document.querySelector("#user-score");
let comp_score = document.querySelector("#comp-score");
rock.addEventListener("click", () => {
    let S = Math.floor(Math.random() * 3) + 1;
    if (S === 1) {
        text.innerHTML = "its a draw";
    }
    else if (S === 2) {
        text.innerHTML = "you win";
        your_score++;
        user_score.innerHTML = your_score;
    }
    else {
        text.innerHTML = "computer win";
        computer_score++;
        comp_score.innerHTML = computer_score;
    }
});
paper.addEventListener("click", () => {
    let S = Math.floor(Math.random() * 3) + 1;
    if (S === 2) {
        text.innerHTML = "its a draw";
    }
    else if (S === 1) {
        text.innerHTML = "you win";
        your_score++;
        user_score.innerHTML = your_score;
    }
    else {
        text.innerHTML = "computer win";
        computer_score++;
        comp_score.innerHTML = computer_score;
    }
});
scissors.addEventListener("click", () => {
    let S = Math.floor(Math.random() * 3) + 1;
    if (S === 3) {
        text.innerHTML = "its a draw";
    }
    else if (S === 2) {
        text.innerHTML = "you win";
        your_score++;
        user_score.innerHTML = your_score;
    }
    else {
        text.innerHTML = "computer win";
        computer_score++;
        comp_score.innerHTML = computer_score;
    }
});
let reset = document.querySelector(".reset-button");
reset.addEventListener("click", () => {
    your_score = 0;
    computer_score = 0;
    user_score.innerHTML = your_score;
    comp_score.innerHTML = computer_score;
    text.innerHTML = "Click on the buttons to start the game";
}); 
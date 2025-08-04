// Selecting Elements
const player0El = document.querySelector(".player--0");
const player1El = document.querySelector(".player--1");
const score0El = document.querySelector("#score--0");
const score1El = document.getElementById("score--1");
const current0El = document.getElementById("current--0");
const current1El = document.getElementById("current--1");
const diceEl = document.querySelector(".dice");
const btnNew = document.querySelector(".btn--new");
const btnRoll = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");

let activeplayer = 0;
let winner = 0;
let game = 1;

btnRoll.addEventListener('click', () => {
    if (!game) {
        return;
    }

    const imgs = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"];
    let index = Math.floor(Math.random() * imgs.length);
    diceEl.src = "./imgs/" + imgs[index];

    const scoreEl = document.getElementById(`score--${activeplayer}`);
    const currentEl = document.getElementById(`current--${activeplayer}`);

    if (index === 0) {
        currentEl.textContent = "0";
        if (Number(scoreEl.textContent) >= 20) {
            document.querySelector('.player--${activeplayer}').classList.add('player--winner');
            game = 0;
            return;
        }
        document.querySelector(`.player--${activeplayer}`).classList.remove('player--active');
        activeplayer = activeplayer === 0 ? 1 : 0;
        document.querySelector(`.player--${activeplayer}`).classList.add('player--active');
    } else {
        currentEl.textContent = Number(currentEl.textContent) + index + 1;
    }
});

btnHold.addEventListener('click', () => {
    if (!game) {
        return;
    }

    const scoreEl = document.getElementById(`score--${activeplayer}`);
    const currentEl = document.getElementById(`current--${activeplayer}`);

    scoreEl.textContent = Number(scoreEl.textContent) + Number(currentEl.textContent);
    currentEl.textContent = "0";
    if (Number(scoreEl.textContent) >= 20) {
        document.querySelector(`.player--${activeplayer}`).classList.add('player--winner');
        game = 0;
        return;
    }
    document.querySelector(`.player--${activeplayer}`).classList.remove('player--active');
    activeplayer = activeplayer === 0 ? 1 : 0;
    document.querySelector(`.player--${activeplayer}`).classList.add('player--active');

});

btnNew.addEventListener('click', () => {
    score0El.textContent = "0";
    score1El.textContent = "0";
    current0El.textContent = "0";
    current1El.textContent = "0";
    activeplayer = 0;
    game = 1;
    player0El.classList.remove("player--winner");
    player1El.classList.remove("player--winner");
    diceEl.src = "./imgs/5.jpg";
});


const page = document.getElementById("phone-display");
const numbers = document.getElementById("number-track");
const arrow = document.getElementById("arrow");
const popAction = document.getElementById("popup-actions");
const btnDone = document.getElementById("btn-done");
const btnBack = document.getElementById("btn-restart");
const btnSpace = document.getElementById("btn-space");
const btnDel = document.getElementById("btn-delete");

let done = false;
let moveRight = true;
let arrowPosition = 5;
let arrowSpeed = 1;
let phoneNumber = [];
let numberLine = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let currentNumberLine = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];


btnSpace.addEventListener("click", addNumberAboveArrow);
btnDel.addEventListener("click", removeNumberAboveArrow);
btnBack.addEventListener("click", function(){
    this.blur();
    restart();
});
btnDone.addEventListener("click", function(){
    alert("Your phone number is: (" + phoneNumber[0] + phoneNumber[1] + phoneNumber[2] + ") " + phoneNumber[3] + phoneNumber[4] + phoneNumber[5] + "-" + phoneNumber[6] + phoneNumber[7] + phoneNumber [8] + phoneNumber[9]);
    this.blur();
    restart();
});

document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        addNumberAboveArrow();
    } else if (event.key === "Backspace" || event.key === "Delete" ) {
        removeNumberAboveArrow();
    }
});

function restart() {
    done = false;
    moveRight = true;
    arrowPosition = 5;
    arrowSpeed = 1;
    phoneNumber = [];
    popAction.classList.remove("is-visible");  
    updatePhoneNumberDisplay(); 
    arrow.style.display = "block";
    updatePhoneNumberDisplay();
    updateNumberTrack(numberLine);
}

setInterval(function() {
    if (done){
        return;
    }

    if (moveRight) {
        arrowPosition = arrowPosition + arrowSpeed;
        if (arrowPosition >= 95) {
            arrowPosition = 95;
            moveRight = false;
        }
    }
    else {
        arrowPosition = arrowPosition - arrowSpeed;
        if (arrowPosition <= 5) {
            arrowPosition = 5;
            moveRight = true;
        }
    }
    arrow.style.left = arrowPosition + "%";
    console.log(arrowPosition);
}, 20);

function numAboveArrow(){
    let num = Math.floor(arrowPosition / 10);
    return currentNumberLine[num];
}

function addNumberAboveArrow(){
    let num = numAboveArrow();
    if (phoneNumber.length >= 10) {
        return;
    }
    phoneNumber.push(num);
    updatePhoneNumberDisplay();
    let shuffled = shuffleNumbers(numberLine);
    updateNumberTrack(shuffled);
    if (arrowSpeed < 1) {
        arrowSpeed =1;
    }
    else{
        arrowSpeed += 0.35;
    }
}

function removeNumberAboveArrow(){
    phoneNumber.pop();
    updatePhoneNumberDisplay();
    if (arrowSpeed < 1.35) {
        arrowSpeed = 1;
    }
    else{
        arrowSpeed -= 0.35;
    }
}

function updatePhoneNumberDisplay(){
    let spaces = ["_", "_", "_", "_", "_", "_", "_", "_", "_", "_"];
    for (let i = 0; i < phoneNumber.length; i++) {
        spaces[i] = phoneNumber[i];
    }
    page.textContent = "("+spaces[0]+spaces[1]+spaces[2]+") "+spaces[3]+spaces[4]+spaces[5]+"-"+spaces[6]+spaces[7]+spaces[8]+spaces[9];

    if (phoneNumber.length === 10) {
        done = true;
        popAction.classList.add("is-visible");
        arrow.style.display = "none";
    }  
}

function shuffleNumbers(numberLine) {
    const numberLineCopy = [];
    for (let i = 0; i < numberLine.length; i++) {
        numberLineCopy.push(numberLine[i]);
    }
    for (let i = numberLineCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        let temp = numberLineCopy[i];
        numberLineCopy[i] = numberLineCopy[j];
        numberLineCopy[j] = temp;
    }
    return numberLineCopy;
}

function updateNumberTrack(array) {
    currentNumberLine = array;
    numbers.innerHTML = "";
    for (let i = 0; i < currentNumberLine.length; i++) {
        const numberDiv = document.createElement("div");
        numberDiv.className = "digit-slot";
        numberDiv.setAttribute("data-digit", currentNumberLine[i]);
        numberDiv.textContent = currentNumberLine[i];
        numbers.appendChild(numberDiv);
    }
}


updatePhoneNumberDisplay();


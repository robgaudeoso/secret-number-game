let listOfPastSecretNumbers = [];
let limitOfNumbers = 10;
let secretNumber = generateRandomNumber();
let tries = 1;


function textExhibition(tag, text) {
    let field = document.querySelector(tag);
    field.innerHTML = text;
    responsiveVoice.speak(text, 'Brazilian Portuguese Female', { rate: 1.2 });
}

function firstMessageExhibition() {
    textExhibition('h1', 'Secret Number');
    textExhibition('p', 'Guess a number between 1 and 10');
}

firstMessageExhibition();

function verifyGuess() {
    let guess = document.querySelector('input').value;
    let triesWord = tries > 1 ? 'tentativas' : 'tentativa';
    let triesMessage = `Você descobriu o número secreto com ${tries} ${triesWord}!`;
    if (guess == secretNumber) {
        textExhibition('h1', 'Acertou!');
        textExhibition('p', triesMessage);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        textExhibition('h1', 'Errou!');
        if (guess > secretNumber) {
            textExhibition('p', 'O número secreto é menor');
        } else {
            textExhibition('p', 'O número secreto é maior');
        }
        tries++;
        cleanInput();
    }
}

function generateRandomNumber() {
    let number = parseInt(Math.random() * 10 + 1);
    let qtdOfPastSecretNumbers = listOfPastSecretNumbers.length;

    if (qtdOfPastSecretNumbers == limitOfNumbers) {
        listOfPastSecretNumbers = [];
    }

    if (listOfPastSecretNumbers.includes(number)) {
        return generateRandomNumber();
    } else {
        listOfPastSecretNumbers.push(number);
        return number;
    }
}

function cleanInput() {
    guess = document.querySelector('input');
    guess.value = '';
}

function newGame() {
    secretNumber = generateRandomNumber();
    cleanInput();
    tries = 1;
    firstMessageExhibition();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
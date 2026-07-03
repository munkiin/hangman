const hangmanContainer = document.getElementById('hangman-container')
const randomWord = document.getElementById('random-word')
const alphabet = document.getElementById('alphabet')
const Incorrect = document.getElementById('Incorrect')
const imga = document.getElementById('imga')

const randomugnuud = ['turuu', 'munkhjin', 'fuzetea']

const randomNumber = Math.floor(Math.random() * randomugnuud.length)
const word = randomugnuud[randomNumber]


let sum = ''
let ClickedLetters = []
let display = ''

for (i = 0; i < word.length; i++) {
    sum = sum + ' _ '
}
randomWord.innerHTML = sum
const characters = [

    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"

];

let Incorrectguess = 0



for (let i = 0; i < characters.length; i++) {
    const alphabetButton = document.createElement('button')
    alphabetButton.innerHTML = characters[i]
    alphabetButton.addEventListener('click', function () {
        ClickedLetters.push(characters[i])
        let displayLetter = ''
        alphabetButton.disabled = true


        if (word.toUpperCase().includes(characters[i]) === false) {
            Incorrectguess = Incorrectguess + 1
            imga.src = Incorrectguess + ".jpg"
            Incorrect.innerHTML = "Fail:  " + Incorrectguess
        }



        for (let j = 0; j < word.length; j++) {
            if (ClickedLetters.includes(word[j].toUpperCase())) {
                displayLetter = displayLetter + word[j]
                randomWord.innerHTML = displayLetter
            } else {
                displayLetter = displayLetter + ' _ '
                randomWord.innerHTML = displayLetter
            }
        }
        if (Incorrectguess === 8) {
            alert("YOU HAVE LOST")

        } else if (!randomWord.innerText.includes('_')) {
            alert("YOU HAVE WON")
        }

    })


    alphabet.appendChild(alphabetButton)
}



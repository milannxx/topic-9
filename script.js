// 1
const array = ['Mango', 'Poly', 'Ajax']

function logItems(array) {

    let index = 1

    for (const name of array) {
        console.log(`${index} - ${name}`)
        index++
    }
}

logItems(array)

// 2
const message = 'в рядку будуть тільки слова і прогалини'
const pricePerWord = 2

function calculateEngravingPrice(message, pricePerWord) {
    const words = message.split(" ")
    return words.length * pricePerWord
}

console.log(calculateEngravingPrice(message, pricePerWord))

// 3
const string = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur sint et ut nesciunt repudiandae sequi aperiam'

function findLongestWord(string) {
    const word = string.split(" ")
    let theLongestWord = ''

    for (const value of word) {
        if (value.length > theLongestWord.length) {
            theLongestWord = value
        }
    }

    return theLongestWord
}

console.log(findLongestWord(string))

// 4

function formatString(string) {
    if (string.length < 40) {
        return string
    } 
    return string.slice(0, 40) + '...'
}

console.log(formatString(string))

// 5
const text = 'Lorem spam ipsum dolor sit amet, consectetur adipisicing elit. Tenetur sint et ut nesciunt repudiandae sequi aperiam'

function checkForSpam(text) {
    return text.includes('spam' || 'sale')
}

console.log(checkForSpam(text))

// 6
let input
const numbers = []
let total = 0

while (true) {
    input = prompt('Введіть число');

    if (input === null) {
        break
    }

    if (isNaN(input)) {
        alert('Було введено не число, попробуйте ще раз')
        continue
    }
    numbers.push(Number(input))
}

for (const num of numbers) {
    total += num
}

console.log(total)

// 7
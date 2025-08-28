

let pcard = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"]
let suites = ["♠","♥","♦","♣"]
let deck = new Array
let cardOne = document.getElementById("card-1")
let cardTwo = document.getElementById("card-2")
let cardThree = document.getElementById("card-3")
let sumCard = document.getElementById("sum-card")
let dealerMsg = document.getElementById("dealer-msg")
let cardOneSuiteOne = document.getElementById("card-1-suite-1")
let cardOneSuiteTwo = document.getElementById("card-1-suite-2")
let cardTwpSuiteOne = document.getElementById("card-2-suite-1")
let cardTwpSuiteTwo = document.getElementById("card-2-suite-2")
let cardThreeSuiteOne = document.getElementById("card-3-suite-1")
let cardThreeSuiteTwo = document.getElementById("card-3-suite-2")
let divFirstCard = document.getElementById("first-card")
let divSecondCard = document.getElementById("second-card")
let divThirdCard = document.getElementById("third-card")
let buttonStart = document.getElementById("startgame")
let buttonHit = document.getElementById("hitgame")
let cardSum = 0
let isAlive = false
let hasBlackJack = false
let another = 0


dealerMsg.textContent = "Ready?"

function startGame(){
    divThirdCard.style.display = "none"
    cardThree.textContent = ""
    cardThreeSuiteOne.textContent = ""
    cardThreeSuiteTwo.textContent = ""
    newDeck()
    
}

buttonStart.addEventListener("click", function(){
    divFirstCard.style.background = "white"
    divSecondCard.style.background = "white"
})

function newDeck(){
    for (let i = 0; i < pcard.length; i++){
        for(let j = 0; j < suites.length; j++ ){
            let value = parseInt(pcard[i])
            if (pcard[i] == "J" || pcard[i] == "K" || pcard[i] == "Q"){
                value = 10
            }
            if (pcard[i] == "A" ){
                value = 11
            }
            let cards = { card: pcard[i], suite: suites[j], values: value
            }
            deck.push(cards)
            randomCard()
        }
    }
}


function randomCard(){
    let randomOne = Math.floor(Math.random()*deck.length)
    let randomTwo = Math.floor(Math.random()*deck.length)
    cardOne.textContent = deck[randomOne].card 
    cardOneSuiteOne.textContent = deck[randomOne].suite
    cardOneSuiteTwo.textContent = deck[randomOne].suite
    cardTwo.textContent = deck[randomTwo].card
    cardTwpSuiteOne.textContent = deck[randomTwo].suite
    cardTwpSuiteTwo.textContent = deck[randomTwo].suite
    cardSum = deck[randomOne].values + deck[randomTwo].values
    sumCard.textContent = "Card Total:" + " "+ cardSum
    playerCheck()
}

function playerCheck(){
    
    if(cardSum === 21){
        dealerMsg.textContent = "You've got Blackjack!"
        hasBlackJack = true
    }
    else if(cardSum < 21){
        dealerMsg.textContent = "Do you want to draw another card?"
        isAlive = true
        hasBlackJack = false
    }
    else{
        dealerMsg.textContent = "Better luck next time"
        hasBlackJack = false
        isAlive = false
    }
}


function newCard(){
    divThirdCard.style.display = "flex"
    let randomThree = Math.floor(Math.random()*deck.length)
    cardThree.textContent = deck[randomThree].card 
    cardThreeSuiteOne.textContent = deck[randomThree].suite
    cardThreeSuiteTwo.textContent = deck[randomThree].suite
    cardSum = cardSum + deck[randomThree].values
    sumCard.textContent = "Card Total:" + " "+ cardSum
    another = +1
    playerCheck()
}
    
    

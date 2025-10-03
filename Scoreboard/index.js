let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")
let periodEl= document.getElementById("period")
let countPeriod = 0
let countHome = 0
let countGuest = 0

function add1Home() {
    countHome += 1
    homeEl.textContent = countHome
    
}
function add2Home() {
    countHome += 2
    homeEl.textContent = countHome
    
}
function add3Home() {
    countHome += 3
    homeEl.textContent = countHome
    
}

function add1Guest() {
    countGuest += 1
    guestEl.textContent = countGuest
    
}
function add2Guest() {
    countGuest += 2
    guestEl.textContent = countGuest
    
}
function add3Guest() {
    countGuest += 3
    guestEl.textContent = countGuest
    
}

function newgame() {
    console.log("button clicked")
    countGuest = 0
    countHome = 0
    homeEl.textContent = countHome
    guestEl.textContent = countGuest
}

function add1Period() {
    countPeriod += 1
    periodEl.textContent = countPeriod
    
}

function sub1Period() {
    countPeriod -= 1
    periodEl.textContent = countPeriod
    
}
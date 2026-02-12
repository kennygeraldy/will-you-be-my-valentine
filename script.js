const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

const sadGifs = [
    "https://media.giphy.com/media/TNUgpZJinuIK23YrE6/giphy.gif",
    "https://media.giphy.com/media/w8vfi4nbMYcnIzhIis/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bWg2ZDljd2wyaThjcnIzOThobDJxeGhkeHV6ZHFrNGZiZm0wMG41NSZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/sfIpPNDj8yLodyVxDh/giphy.gif"
];

let messageIndex = 0;
let gifIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const gif = document.querySelector('.gif_container img');
    
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
    
    // Change the GIF (cycles through the 3 sad GIFs)
    gif.src = sadGifs[gifIndex];
    gifIndex = (gifIndex + 1) % sadGifs.length;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
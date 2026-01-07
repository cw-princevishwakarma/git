const blink = document.querySelector('.blink');

setInterval(() => {
    blink.classList.toggle('active');
}, 500);
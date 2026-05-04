let btn1 = document.querySelector('.play-btn1');
let btn2 = document.querySelector('.play-btn2');

let vid1 = document.querySelector('.monkey-one');
let vid2 = document.querySelector('.monkey-two');

let audio1 = document.querySelector('.monkey-audio1');
let audio2 = document.querySelector('.monkey-audio2');

btn1.addEventListener('click', function() {
    vid1.currentTime = 0;
    audio1.currentTime = 0;

    vid1.play();
    audio1.play();
});

btn2.addEventListener('click', function() {
    vid2.currentTime = 0;
    audio2.currentTime = 0;

    vid2.play();
    audio2.play();
});
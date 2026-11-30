const clickSound = new Audio("click.mp3");

document.addEventListener("click", function () {
    clickSound.currentTime = 0;
    clickSound.play().catch(function () {});
});
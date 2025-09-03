// Code to get a random color in a box
function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Color button click
document.getElementById("change-color-btn").addEventListener("click", function () {
    let newColor = getRandomColor();
    document.getElementById("color-box").style.backgroundColor = newColor;
});
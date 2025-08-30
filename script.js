
document.addEventListener("DOMContentLoaded", function() {
    const name = prompt("Hi, what's your name?");
    document.getElementById("welcome").textContent = `Hi ${name}`;
});

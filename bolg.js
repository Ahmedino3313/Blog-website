console.log("Java Script is Working!");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Full blog coming soon!");
    });
});
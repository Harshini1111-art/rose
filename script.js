function createRoses() {
    for (let i = 0; i < 20; i++) {
        let rose = document.createElement("div");
        rose.classList.add("rose");
        rose.innerHTML = "🌹";

        rose.style.left = Math.random() * window.innerWidth + "px";
        rose.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(rose);

        setTimeout(() => {
            rose.remove();
        }, 5000);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const toggles = [
        document.getElementById("lightToggle"),
        document.getElementById("darkToggle")
    ];

    const igniteSound = document.getElementById("igniteSound");

    toggles.forEach(toggle => {
        if (toggle && igniteSound) {
            toggle.addEventListener("change", () => {
                igniteSound.currentTime = 0; 
                igniteSound.play();
            });
        }
    });
});

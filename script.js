const correctPassword = "rose123"; // CHANGE PASSWORD HERE

function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    const error = document.getElementById("error");

    if (input === correctPassword) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("roseDay").classList.remove("hidden");

        // Play music
        document.getElementById("bgMusic").play();
    } else {
        error.textContent = "Wrong password 🌹";
    }
    if (input === correctPassword) {
    document.getElementById("loginBox").style.display = "none";
    
    const roseDay = document.getElementById("roseDay");
    roseDay.classList.remove("hidden");
    
    // Trigger fade-in
    setTimeout(() => {
        roseDay.classList.add("visible");
    }, 50);

    // Play music
    const bgMusic = document.getElementById("bgMusic");
bgMusic.play().catch(err => console.log("Audio failed to play:", err));

} else {
    error.textContent = "Wrong password 🌹";
}

}

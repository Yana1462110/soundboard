function playSound(file) {
    const audio = new Audio(file);

    audio.play().catch(error => {
        console.error("Kon geluid niet afspelen:", error);
    });
}

function goBack() {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        window.location.href = "./";
    }
}

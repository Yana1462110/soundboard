function playSound(file) {
    const audio = new Audio(file);

    audio.play().catch(error => {
        console.error("Kon geluid niet afspelen:", error);
    });
}

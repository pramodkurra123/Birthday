function startSurprise() {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("name");
    const dob = params.get("dob");

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    if (
        today.getMonth() < birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
         today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    document.getElementById("message").innerHTML =
        `🎉 Happy Birthday ${name}! 🎉<br><br>
         🎂 You are now <span class="age">${age}</span> years old!`;

    document.getElementById("song").play();
}
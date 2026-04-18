function register() {
    let user = document.getElementById("regUser").value.trim();
    let pass = document.getElementById("regPass").value;

    if (!user || !pass) {
        document.getElementById("regMsg").innerHTML =
            "<span class='error'>Fill all fields</span>";
        return;
    }

    let hash = simpleHash(pass);
    let strength = checkStrength(pass);

    let existing = users.find(u => u.user === user);

    if (existing) {
        existing.history.push({ hash, strength });
        document.getElementById("regMsg").innerHTML =
            "<span class='success'>User exists → Password updated ✔</span>";
    } else {
        users.push({ user, history: [{ hash, strength }] });
        document.getElementById("regMsg").innerHTML =
            "<span class='success'>New User Registered ✔</span>";
    }

    saveData();

    // ✅ CLEAR INPUTS (important fix)
    document.getElementById("regUser").value = "";
    document.getElementById("regPass").value = "";

    setTimeout(() => showSection("login"), 1000);
}
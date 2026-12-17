
const nameInput = document.getElementById("name");
const letterInput = document.getElementById("letter");
const dateInput = document.getElementById("date");

const result = document.getElementById("result");
const message = document.getElementById("message");

let timer;

function createCapsule() {

    const name = nameInput.value.trim();
    const letter = letterInput.value.trim();
    const date = dateInput.value;

    if (!name || !letter || !date) {
        alert("Please fill all details!");
        return;
    }

    const unlockDate = new Date(date + "T00:00:00");

    if (isNaN(unlockDate.getTime()) ||
        unlockDate.getTime() <= Date.now()) {

        alert("Please select a future date!");
        return;
    }

    const capsule = {
        name: name,
        letter: letter,
        date: unlockDate.getTime()
    };

    localStorage.setItem(
        "myCapsule",
        JSON.stringify(capsule)
    );

    showCapsule();
}

function showCapsule() {

    const saved = localStorage.getItem("myCapsule");

    if (!saved) return;

    const capsule = JSON.parse(saved);

    result.classList.remove("hidden");

    document.getElementById("info").innerText =
        "Created for " + capsule.name;

    if (timer) clearInterval(timer);

    updateCountdown(capsule);

    timer = setInterval(() => {
        updateCountdown(capsule);
    }, 1000);
}

function updateCountdown(capsule) {

    const now = Date.now();
    const distance = capsule.date - now;

    if (distance <= 0) {

        document.getElementById("lock").innerText = "🔓";

        document.getElementById("status").innerText =
            "Your Time Capsule is Unlocked!";

        document.getElementById("countdown").innerText =
            "The Future is Now ❤️";

        message.classList.remove("hidden");

        message.innerText =
            "Dear " + capsule.name + ",\n\n" +
            capsule.letter;

        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance / 3600000) % 24);
    const minutes = Math.floor((distance / 60000) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("lock").innerText = "🔒";

    document.getElementById("status").innerText =
        "Your Capsule is Sealed!";

    document.getElementById("countdown").innerText =
        `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}

function deleteCapsule() {

    if (confirm("Are you sure you want to delete?")) {

        localStorage.removeItem("myCapsule");

        if (timer) clearInterval(timer);

        location.reload();
    }
}

document.getElementById("createBtn")
    .addEventListener("click", createCapsule);

document.getElementById("deleteBtn")
    .addEventListener("click", deleteCapsule);

showCapsule();

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

const minDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0")
].join("-");

dateInput.min = minDate;

const routes = JSON.parse(localStorage.getItem("routes")) || [];

// MAP
const map = L.map('map').setView([14.5995, 120.9842], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// FIND ROUTE
function findRoute() {
    const start = document.getElementById("start").value;
    const end = document.getElementById("end").value;

    if (!start || !end) {
        alert("Enter locations");
        return;
    }

    const fare = (Math.random()*30+10).toFixed(2);
    const traffic = ["Light","Moderate","Heavy"][Math.floor(Math.random()*3)];

    const result = `${start} → ${end}<br>₱${fare} • ${traffic}`;

    document.getElementById("result").innerHTML = result;

    routes.push(`${start} → ${end}`);
    localStorage.setItem("routes", JSON.stringify(routes));
}

// NAVIGATION
function switchTab(tab) {
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(tab).classList.add("active");

    if(tab === "saved") loadRoutes();
}

// LOAD SAVED
function loadRoutes() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    routes.forEach(r => {
        const li = document.createElement("li");
        li.textContent = r;
        list.appendChild(li);
    });
}
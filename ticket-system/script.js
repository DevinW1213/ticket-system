const form = document.getElementById("ticketForm");
const ticketList = document.getElementById("ticketList");

// Load tickets on page load
document.addEventListener("DOMContentLoaded", loadTickets);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const issue = document.getElementById("issue").value;
    const priority = document.getElementById("priority").value;

    const ticket = {
        id: Date.now(),
        name,
        issue,
        priority,
        status: "Open"
    };

    saveTicket(ticket);
    displayTicket(ticket);

    form.reset();
});

// Save to localStorage
function saveTicket(ticket) {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));
}

// Load from localStorage
function loadTickets() {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.forEach(displayTicket);
}

// Display ticket
function displayTicket(ticket) {
    const div = document.createElement("div");
    div.classList.add("ticket");

    // Priority colors
    if (ticket.priority === "High") div.style.borderLeft = "5px solid red";
    else if (ticket.priority === "Medium") div.style.borderLeft = "5px solid orange";
    else div.style.borderLeft = "5px solid green";

    div.innerHTML = `
        <strong>${ticket.name}</strong><br>
        Issue: ${ticket.issue}<br>
        Priority: ${ticket.priority}<br>

        Status:
        <select onchange="updateStatus(${ticket.id}, this.value)">
            <option value="Open" ${ticket.status === "Open" ? "selected" : ""}>Open</option>
            <option value="In Progress" ${ticket.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Resolved" ${ticket.status === "Resolved" ? "selected" : ""}>Resolved</option>
        </select><br>

        <button onclick="deleteTicket(${ticket.id})">Delete</button>
    `;

    ticketList.appendChild(div);
}

// Delete ticket
function deleteTicket(id) {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets = tickets.filter(ticket => ticket.id !== id);

    localStorage.setItem("tickets", JSON.stringify(tickets));
    ticketList.innerHTML = "";
    loadTickets();
}

// Update status
function updateStatus(id, newStatus) {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    tickets = tickets.map(ticket => {
        if (ticket.id === id) {
            ticket.status = newStatus;
        }
        return ticket;
    });

    localStorage.setItem("tickets", JSON.stringify(tickets));
}

// Search tickets
function searchTickets() {
    const search = document.getElementById("search").value.toLowerCase();
    const tickets = document.querySelectorAll(".ticket");

    tickets.forEach(ticket => {
        if (ticket.innerText.toLowerCase().includes(search)) {
            ticket.style.display = "block";
        } else {
            ticket.style.display = "none";
        }
    });
}
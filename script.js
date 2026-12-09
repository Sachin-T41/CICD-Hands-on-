// Service Data

const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];


// HTML Elements

const serviceList = document.getElementById("service-list");

const statusFilter = document.getElementById("status-filter");

const emptyMessage = document.getElementById("empty-message");

const incidentForm = document.getElementById("incident-form");


// Display Services

function displayServices(filter = "All") {

    serviceList.innerHTML = "";

    emptyMessage.textContent = "";

    const filteredServices = services.filter(service => {

        return filter === "All" || service.status === filter;

    });

    if (filteredServices.length === 0) {

        emptyMessage.textContent =
            "No services match this status.";

        return;
    }

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = service.name;

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");
        badge.className = `badge ${service.status}`;
        badge.textContent = service.status;

        statusCell.appendChild(badge);

        const updateCell = document.createElement("td");
        updateCell.textContent = service.update;

        row.appendChild(nameCell);
        row.appendChild(statusCell);
        row.appendChild(updateCell);

        serviceList.appendChild(row);

    });

}


// Update Summary Counts

function updateCounts() {

    const operational = services.filter(
        service => service.status === "Operational"
    ).length;

    const degraded = services.filter(
        service => service.status === "Degraded"
    ).length;

    const outage = services.filter(
        service => service.status === "Outage"
    ).length;

    document.getElementById("operational-count").textContent =
        operational;

    document.getElementById("degraded-count").textContent =
        degraded;

    document.getElementById("outage-count").textContent =
        outage;

}


// Status Filter

statusFilter.addEventListener("change", function () {

    displayServices(this.value);

});


// Incident Form Validation

incidentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const service = document.getElementById("service").value;

    const summary = document.getElementById("summary").value.trim();

    const serviceError = document.getElementById("service-error");

    const summaryError = document.getElementById("summary-error");

    const successMessage = document.getElementById("success-message");


    // Clear Previous Messages

    serviceError.textContent = "";

    summaryError.textContent = "";

    successMessage.textContent = "";


    let valid = true;


    // Validate Service

    if (!services.some(item => item.name === service)) {

        serviceError.textContent =
            "Please select a service.";

        valid = false;

    }


    // Validate Summary

    if (summary.length < 10 || summary.length > 120) {

        summaryError.textContent =
            "Incident summary must contain 10–120 characters.";

        valid = false;

    }


    // Successful Submission

    if (valid) {

        successMessage.textContent =
            `Demo report accepted for ${service}.`;

    }

});


// Initial Page Load

displayServices();

updateCounts();
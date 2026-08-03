// ======================================
// Zambia School Resource Hub
// Admin Dashboard
// ======================================

let allResources = [];

// Wait for the database to open
request.onsuccess = function (event) {

    db = event.target.result;

    loadResources();

};

// Upload Resource
document.getElementById("uploadForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const pdf = document.getElementById("pdfFile").files[0];

    if (!pdf) {
        alert("Please select a PDF.");
        return;
    }

  const resource = {
    title: document.getElementById("title").value,
    subject: document.getElementById("subject").value,
    grade: document.getElementById("grade").value,
    type: document.getElementById("type").value,
    year: document.getElementById("year").value,
    pdf: pdf,
    downloads: 0
};


    const transaction = db.transaction(["resources"], "readwrite");

    const store = transaction.objectStore("resources");

    store.add(resource);

    transaction.oncomplete = function () {

        alert("Upload Successful!");

        document.getElementById("uploadForm").reset();

        loadResources();

    };

});

// Load Resources
function loadResources() {

    const transaction = db.transaction(["resources"], "readonly");

    const store = transaction.objectStore("resources");

    const requestResources = store.getAll();

    requestResources.onsuccess = function () {

        allResources = requestResources.result.sort(function (a, b) {

            return b.id - a.id;

        });

        displayResources(allResources);

    };

}
// Display Resources
function displayResources(resources) {

    const list = document.getElementById("resourceList");

    if (resources.length === 0) {

        list.innerHTML = "<p>No resources uploaded yet.</p>";

        document.getElementById("totalResources").textContent = 0;
        document.getElementById("totalBooks").textContent = 0;
        document.getElementById("totalPastPapers").textContent = 0;

        document.getElementById("grade7Count").textContent = 0;
        document.getElementById("form1Count").textContent = 0;
        document.getElementById("form2Count").textContent = 0;
        document.getElementById("form3Count").textContent = 0;
        document.getElementById("form4Count").textContent = 0;
        document.getElementById("form5Count").textContent = 0;

        return;
    }

    list.innerHTML = "";

    resources.forEach(function (resource) {

        const pdfURL = URL.createObjectURL(resource.pdf);

        list.innerHTML += `
            <div class="resource-item">

                <h3>${resource.title}</h3>

                <p><strong>Subject:</strong> ${resource.subject}</p>
                <p><strong>Grade:</strong> ${resource.grade}</p>
                <p><strong>Type:</strong> ${resource.type}</p>
                <p><strong>Year:</strong> ${resource.year}</p>
                <p><strong>Downloads:</strong> ${resource.downloads || 0}</p>

                <a href="${pdfURL}" target="_blank">
                    <button>📖 Open PDF</button>
                </a>

                <button onclick="editResource(${resource.id})">
                    ✏️ Edit
                </button>

                <button onclick="deleteResource(${resource.id})">
                    🗑 Delete
                </button>

                <hr>

            </div>
        `;

    });

    document.getElementById("totalResources").textContent = allResources.length;
    document.getElementById("totalBooks").textContent =
        allResources.filter(r => r.type === "Book").length;
    document.getElementById("totalPastPapers").textContent =
        allResources.filter(r => r.type === "Past Paper").length;

    document.getElementById("grade7Count").textContent =
        allResources.filter(r => r.grade === "Grade 7").length;

    document.getElementById("form1Count").textContent =
        allResources.filter(r => r.grade === "Form 1").length;

    document.getElementById("form2Count").textContent =
        allResources.filter(r => r.grade === "Form 2").length;

    document.getElementById("form3Count").textContent =
        allResources.filter(r => r.grade === "Form 3").length;

    document.getElementById("form4Count").textContent =
        allResources.filter(r => r.grade === "Form 4").length;

    document.getElementById("form5Count").textContent =
        allResources.filter(r => r.grade === "Form 5").length;

        // Top 5 Downloaded Resources
const topDownloads = [...allResources]
    .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
    .slice(0, 5);

const topList = document.getElementById("topDownloads");

if (topDownloads.length === 0) {

    topList.innerHTML = "<p>No downloads yet.</p>";

} else {

    topList.innerHTML = "";

    topDownloads.forEach(function(resource) {

        topList.innerHTML += `
            <p>
                📘 ${resource.title}
                <br>
                <small>Downloads: ${resource.downloads || 0}</small>
            </p>
        `;

    });

}

}

// Search Resources
function searchAdminResources() {

    const search = document.getElementById("adminSearch").value.toLowerCase();

    const filtered = allResources.filter(function (resource) {

        return (
            resource.title.toLowerCase().includes(search) ||
            resource.subject.toLowerCase().includes(search) ||
            resource.grade.toLowerCase().includes(search)
        );

    });

    displayResources(filtered);

}

// Edit Resource
function editResource(id) {

    const resource = allResources.find(function (item) {
        return item.id === id;
    });

    if (!resource) return;

    const newTitle = prompt("Edit Title", resource.title);
    if (newTitle === null) return;

    const newSubject = prompt("Edit Subject", resource.subject);
    if (newSubject === null) return;

    const newGrade = prompt("Edit Grade", resource.grade);
    if (newGrade === null) return;

    const newType = prompt("Edit Type (Book or Past Paper)", resource.type);
    if (newType === null) return;

    const newYear = prompt("Edit Year", resource.year);
    if (newYear === null) return;

    resource.title = newTitle;
    resource.subject = newSubject;
    resource.grade = newGrade;
    resource.type = newType;
    resource.year = newYear;

    const transaction = db.transaction(["resources"], "readwrite");
    const store = transaction.objectStore("resources");

    store.put(resource);

    transaction.oncomplete = function () {

        alert("Resource Updated Successfully!");
        loadResources();

    };

}

// Delete Resource
function deleteResource(id) {

    if (!confirm("Delete this resource?")) return;

    const transaction = db.transaction(["resources"], "readwrite");
    const store = transaction.objectStore("resources");

    store.delete(id);

    transaction.oncomplete = function () {

        alert("Resource Deleted");
        loadResources();

    };

}

// Logout
function logout() {

    window.location.href = "login.html";

}


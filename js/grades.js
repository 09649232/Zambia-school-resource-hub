let db;
let allResources = [];

// Get grade from URL
const params = new URLSearchParams(window.location.search);
const selectedGrade = params.get("grade") || "Grade 7";
console.log("Selected Grade:", selectedGrade);

document.getElementById("gradeTitle").textContent = selectedGrade;

// Open database
const request = indexedDB.open("ZambiaSchoolHubDB", 1);

request.onsuccess = function (event) {

    db = event.target.result;
    loadResources();

};

function loadResources() {

    const transaction = db.transaction(["resources"], "readonly");
    const store = transaction.objectStore("resources");

    const requestResources = store.getAll();

    requestResources.onsuccess = function () {

       console.log("Selected Grade:", selectedGrade);
console.log("All Resources:", requestResources.result);

allResources = requestResources.result;

        filterResources();

    };

}

function displayResources(resources) {

    const list = document.getElementById("resourceList");

    list.innerHTML = "";

    if (resources.length === 0) {

        list.innerHTML = "<p>No resources found.</p>";
        return;

    }

    resources.forEach(function (resource) {

        const pdfURL = URL.createObjectURL(resource.pdf);

        list.innerHTML += `
            <div class="resource-item">

                <h3>${resource.title}</h3>

                <p><strong>Subject:</strong> ${resource.subject}</p>

                <p><strong>Type:</strong> ${resource.type}</p>

                <p><strong>Year:</strong> ${resource.year}</p>

                <a href="${pdfURL}" target="_blank">
                 <button>📖 Open PDF</button>
                </a>

                <button onclick="downloadResource(${resource.id})">
                 ⬇️ Download PDF
                </button>

                <button onclick="previewResource(${resource.id})">
                 👁️ Preview
                </button>

                <button onclick="toggleFavorite(${resource.id})">
                  ⭐ Favorite
                </button>


                <hr>

            </div>
        `;

    });

}

function openResource(id) {

    const transaction = db.transaction(["resources"], "readwrite");
    const store = transaction.objectStore("resources");

    const request = store.get(id);

    request.onsuccess = function () {

        const resource = request.result;

        if (!resource) return;

        // Increase download count
        resource.downloads = (resource.downloads || 0) + 1;

        // Save updated resource
        store.put(resource);

        // Open the PDF
        const pdfURL = URL.createObjectURL(resource.pdf);

        window.open(pdfURL, "_blank");

    };

}

function downloadResource(id) {

    const transaction = db.transaction(["resources"], "readwrite");
    const store = transaction.objectStore("resources");

    const request = store.get(id);

    request.onsuccess = function () {

        const resource = request.result;

        if (!resource) return;

        // Increase download count
        resource.downloads = (resource.downloads || 0) + 1;

        store.put(resource);

        // Download PDF
        const pdfURL = URL.createObjectURL(resource.pdf);

        const a = document.createElement("a");
        a.href = pdfURL;
        a.download = resource.title + ".pdf";
        a.click();

        URL.revokeObjectURL(pdfURL);

    };

}

function filterResources() {

    const search = document.getElementById("searchInput").value.toLowerCase();
    const subject = document.getElementById("subjectFilter").value;
    const type = document.getElementById("typeFilter").value;

  const filtered = allResources.filter(function (resource) {

    const matchesGrade =
        resource.grade === selectedGrade;

    const matchesSearch =
        resource.title.toLowerCase().includes(search) ||
        resource.subject.toLowerCase().includes(search);

    const matchesSubject =
        subject === "All" || resource.subject === subject;

    const matchesType =
        type === "All" || resource.type === type;

    return matchesGrade &&
           matchesSearch &&
           matchesSubject &&
           matchesType;

});

    displayResources(filtered);

}

function searchResources() {

    filterResources();

}

function previewResource(id) {

    const resource = allResources.find(function(item) {
        return item.id === id;
    });

    if (!resource) return;

    document.getElementById("previewTitle").textContent = resource.title;
    document.getElementById("previewSubject").textContent = resource.subject;
    document.getElementById("previewGrade").textContent = resource.grade;
    document.getElementById("previewType").textContent = resource.type;
    document.getElementById("previewYear").textContent = resource.year;
    document.getElementById("previewDownloads").textContent =
        resource.downloads || 0;

    const pdfURL = URL.createObjectURL(resource.pdf);

    document.getElementById("previewOpenBtn").onclick = function () {
        window.open(pdfURL, "_blank");
    };

    document.getElementById("previewModal").style.display = "block";

}

function closePreview() {

    document.getElementById("previewModal").style.display = "none";

}

function toggleFavorite(id) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(id)) {

        favorites = favorites.filter(function(item) {
            return item !== id;
        });

        alert("❌ Removed from Favorites");

    } else {

        favorites.push(id);

        alert("⭐ Added to Favorites");

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

}
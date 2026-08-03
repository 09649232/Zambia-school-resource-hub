// ======================================
// Zambia School Resource Hub
// Main App Script
// ======================================

// Open Grade Page
function openGrade(grade) {
    window.location.href = "grade.html?grade=" + encodeURIComponent(grade);
}

// Teacher Login
function teacherLogin() {
    window.location.href = "login.html";
}

// About Page
function aboutPage() {
    window.location.href = "about.html";
}

// Register Service Worker
if ("serviceWorker" in navigator) {

    window.addEventListener("load", function () {

        navigator.serviceWorker.register("sw.js")

            .then(function (registration) {
                console.log("✅ Service Worker Registered:", registration.scope);
            })

            .catch(function (error) {
                console.error("❌ Service Worker Failed:", error);
            });

    });

}

// Load Recently Uploaded Resources
function loadRecentResources() {

    const request = indexedDB.open("ZambiaSchoolHubDB", 1);

    request.onsuccess = function (event) {

        const db = event.target.result;

        const transaction = db.transaction(["resources"], "readonly");
        const store = transaction.objectStore("resources");

        const getAll = store.getAll();

        getAll.onsuccess = function () {

            const resources = getAll.result;

            const recent = resources.slice(-5).reverse();

            const container = document.getElementById("recentResources");

            if (!container) return;

            if (recent.length === 0) {
                container.innerHTML = "<p>No resources uploaded yet.</p>";
                return;
            }

            container.innerHTML = "";

            recent.forEach(function(resource) {

                container.innerHTML += `
                    <div class="resource-item">
                        <h3>${resource.title}</h3>
                        <p>${resource.subject} | ${resource.grade}</p>
                        <p>${resource.type}</p>
                    </div>
                `;
            });

        };

    };

}

loadRecentResources();

function loadTopDownloads() {

    const request = indexedDB.open("ZambiaSchoolHubDB", 1);

    request.onsuccess = function (event) {

        const db = event.target.result;

        const transaction = db.transaction(["resources"], "readonly");
        const store = transaction.objectStore("resources");

        const getAll = store.getAll();

        getAll.onsuccess = function () {

            const resources = getAll.result;

            resources.sort(function (a, b) {
                return (b.downloads || 0) - (a.downloads || 0);
            });

            const popular = document.getElementById("popularResources");

            if (!popular) return;

            if (resources.length === 0) {
            popular.innerHTML = "<p>No downloads yet.</p>";
            }

            popular.innerHTML = "";

            resources.slice(0, 5).forEach(function (resource) {

                popular.innerHTML += `
                    <div class="resource-item">
                        <h3>${resource.title}</h3>
                        <p>${resource.subject} • ${resource.grade}</p>
                        <p>⬇ Downloads: ${resource.downloads || 0}</p>
                    </div>
                `;

            });

        };

    };

}
loadTopDownloads();


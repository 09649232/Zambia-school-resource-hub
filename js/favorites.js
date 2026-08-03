let db;

// Open the database
const request = indexedDB.open("ZambiaSchoolHubDB", 1);

request.onsuccess = function (event) {

    db = event.target.result;

    loadFavorites();

};

function loadFavorites() {

    const favoriteIds =
        JSON.parse(localStorage.getItem("favorites")) || [];

    const transaction = db.transaction(["resources"], "readonly");
    const store = transaction.objectStore("resources");

    const request = store.getAll();

    request.onsuccess = function () {

        const resources = request.result;

        const favorites = resources.filter(function (resource) {
            return favoriteIds.includes(resource.id);
        });

        displayFavorites(favorites);

    };

}

function displayFavorites(resources) {

    const list = document.getElementById("favoritesList");

    if (resources.length === 0) {

        list.innerHTML = "<p>No favorite resources yet.</p>";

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

            <a href="${pdfURL}" target="_blank">
                <button>📖 Open PDF</button>
            </a>

            <a href="${pdfURL}" download="${resource.title}.pdf">
                <button>⬇️ Download PDF</button>
            </a>

            <button onclick="removeFavorite(${resource.id})">
                ❌ Remove Favorite
            </button>

            <hr>

        </div>

        `;

    });

}

function removeFavorite(id) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    favorites = favorites.filter(function (item) {
        return item !== id;
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));

    loadFavorites();

}
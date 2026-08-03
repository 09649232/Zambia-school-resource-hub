// =========================================
// Zambia School Resource Hub
// IndexedDB Storage
// =========================================

let db;

// Open (or create) the database
const request = indexedDB.open("ZambiaSchoolHubDB", 1);

// Create database tables the first time
request.onupgradeneeded = function (event) {

    db = event.target.result;

    // Create the Resources table
    if (!db.objectStoreNames.contains("resources")) {

        const store = db.createObjectStore("resources", {
            keyPath: "id",
            autoIncrement: true
        });

        // Create searchable fields
        store.createIndex("grade", "grade", { unique: false });
        store.createIndex("subject", "subject", { unique: false });
        store.createIndex("type", "type", { unique: false });
        store.createIndex("year", "year", { unique: false });

    }

};

// Database opened successfully
request.onsuccess = function (event) {

    db = event.target.result;

    console.log("✅ Database Connected");

};

// Database error
request.onerror = function () {

    console.error("❌ Database Failed To Open");

};

// ========================================
// WILDLIFE EXPLORER 2.0
// FAVORITES / MY COLLECTION
// ========================================

const FAVORITES_KEY = "wildlifeExplorerFavorites";

// Get saved favorites from the browser
function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch (error) {
        return [];
    }
}

// Save favorites to the browser
function storeFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

// Check whether an animal is already saved
function isFavorite(animalId) {
    return getFavorites().some(animal => animal.id === animalId);
}

// Add or remove an animal
function toggleFavorite(animal) {
    let favorites = getFavorites();

    if (favorites.some(item => item.id === animal.id)) {
        favorites = favorites.filter(item => item.id !== animal.id);
    } else {
        favorites.push(animal);
    }

    storeFavorites(favorites);
    updateFavoriteButtons();

    // Refresh the collection if it is currently open
    if (typeof renderCollection === "function") {
        renderCollection();
    }
}

// Update all save buttons on the page
function updateFavoriteButtons() {
    document.querySelectorAll("[data-favorite-button]").forEach(button => {
        const saved = isFavorite(button.dataset.animalId);

        button.innerHTML = saved
            ? "♥ Saved to My Collection"
            : "♡ Save to My Collection";

        button.classList.toggle("is-saved", saved);
        button.setAttribute("aria-pressed", saved ? "true" : "false");
    });
}

// Set up the reusable animal profile button
function setupAnimalFavorite() {
    const button = document.querySelector("[data-favorite-button]");

    if (!button) return;

    const params = new URLSearchParams(window.location.search);
    const animalId = params.get("animal");

    if (!animalId || typeof animals === "undefined" || !animals[animalId]) {
        button.hidden = true;
        return;
    }

    const animal = animals[animalId];

    button.dataset.animalId = animalId;
    button.dataset.animalName = animal.name;
    button.dataset.animalImage = animal.image;
    button.dataset.animalCategory = animal.category;
    button.dataset.animalDescription = animal.intro;
    button.dataset.animalUrl = `animal.html?animal=${animalId}`;

    button.addEventListener("click", () => {
        toggleFavorite({
            id: animalId,
            name: animal.name,
            image: animal.image,
            category: animal.category,
            description: animal.intro,
            url: `animal.html?animal=${animalId}`
        });
    });

    updateFavoriteButtons();
}

// Start the favorite feature
document.addEventListener("DOMContentLoaded", () => {
    setupAnimalFavorite();
    updateFavoriteButtons();
});


// ========================================
// WILDLIFE EXPLORER 2.0
// MY COLLECTION PAGE
// ========================================

function renderCollection() {
    const grid = document.getElementById("collectionGrid");
    const emptyMessage = document.getElementById("emptyCollection");
    const count = document.getElementById("collectionCount");

    if (!grid || !emptyMessage || !count) return;

    const favorites = getFavorites();

    count.textContent = `${favorites.length} ${
        favorites.length === 1 ? "animal" : "animals"
    } saved`;

    grid.innerHTML = "";

    if (favorites.length === 0) {
        emptyMessage.hidden = false;
        grid.hidden = true;
        return;
    }

    emptyMessage.hidden = true;
    grid.hidden = false;

    favorites.forEach(animal => {
        const card = document.createElement("div");
        card.className = "col-sm-6 col-lg-4 col-xl-3";

        card.innerHTML = `
            <article class="directory-card collection-card">
                <img src="${animal.image}" alt="${animal.name}">
                <div class="directory-card-body">
                    <span class="animal-type">${animal.category}</span>
                    <h3>${animal.name}</h3>
                    <p>${animal.description}</p>

                    <a href="${animal.url}" class="card-link">
                        View Animal Profile →
                    </a>

                    <button
                        type="button"
                        class="remove-favorite"
                        data-remove-id="${animal.id}">
                        ♥ Remove from Collection
                    </button>
                </div>
            </article>
        `;

        grid.appendChild(card);
    });

    // Add remove functionality
    grid.querySelectorAll("[data-remove-id]").forEach(button => {
        button.addEventListener("click", () => {
            const animalId = button.dataset.removeId;

            const updatedFavorites = getFavorites().filter(
                animal => animal.id !== animalId
            );

            storeFavorites(updatedFavorites);
            renderCollection();
        });
    });
}

document.addEventListener("DOMContentLoaded", renderCollection);

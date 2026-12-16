
// ========================================
// WILDLIFE EXPLORER 2.0
// Animal Directory Search and Filters
// ========================================

const searchInput = document.getElementById("animalSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const animalCards = document.querySelectorAll(".animal-item");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const clearFiltersButton = document.getElementById("clearFilters");
const resetSearchButton = document.getElementById("resetSearch");

let activeCategory = "all";

// Filter animals based on the selected category and search text
function filterAnimals() {
    const searchText = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    animalCards.forEach(card => {
        const animalName = card.dataset.name.toLowerCase();
        const category = card.dataset.category.toLowerCase();
        const cardText = card.textContent.toLowerCase();

        const matchesSearch =
            animalName.includes(searchText) ||
            cardText.includes(searchText);

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        const shouldShow = matchesSearch && matchesCategory;

        card.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount++;
        }
    });

    // Update result count
    resultCount.textContent =
        `Showing ${visibleCount} ${visibleCount === 1 ? "animal" : "animals"}`;

    // Display a message when no animals match
    noResults.hidden = visibleCount !== 0;
}

// Handle category button clicks
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.filter;

        // Update active button styling and accessibility state
        filterButtons.forEach(filterButton => {
            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", isActive);
        });

        filterAnimals();
    });
});

// Handle search input
searchInput.addEventListener("input", filterAnimals);

// Reset search and category filters
function resetFilters() {
    searchInput.value = "";
    activeCategory = "all";

    filterButtons.forEach(button => {
        const isActive = button.dataset.filter === "all";

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });

    filterAnimals();
}

clearFiltersButton.addEventListener("click", resetFilters);
resetSearchButton.addEventListener("click", resetFilters);

// Display the initial directory
filterAnimals();

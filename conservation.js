
// ========================================
// WILDLIFE EXPLORER 2.0
// CONSERVATION INSIGHTS
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    const filterButtons = document.querySelectorAll(
        "[data-status-filter]"
    );

    const speciesCards = document.querySelectorAll(
        ".conservation-item"
    );

    function filterSpecies(selectedStatus) {

        // Update active filter button
        filterButtons.forEach(button => {

            const isActive =
                button.dataset.statusFilter === selectedStatus;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                isActive ? "true" : "false"
            );

        });

        // Show or hide species cards
        speciesCards.forEach(card => {

            const cardStatus = card.dataset.status;

            const matches =
                selectedStatus === "all" ||
                cardStatus === selectedStatus;

            card.hidden = !matches;

        });

    }

    // Listen for filter button clicks
    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            const selectedStatus =
                button.dataset.statusFilter;

            filterSpecies(selectedStatus);

        });

    });

});

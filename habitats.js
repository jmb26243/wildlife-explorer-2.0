
// ========================================
// WILDLIFE EXPLORER 2.0
// HABITATS EXPLORER
// ========================================

const habitatAnimals = {

    rainforest: {
        title: "Rainforest Wildlife",
        description: "Discover animals associated with tropical forests and their diverse ecosystems.",
        animals: [
            {
                name: "Jaguar",
                image: "jaguar.jpg",
                category: "Mammal",
                habitat: "Tropical forests and wetlands",
                description: "A powerful big cat known for its distinctive dark rosette markings.",
                link: "animal.html?animal=jaguar"
            },
            {
                name: "Toucan",
                image: "toucan.jpg",
                category: "Bird",
                habitat: "Tropical forests",
                description: "A colorful bird recognized by its large, distinctive bill.",
                link: "animal.html?animal=toucan"
            },
            {
                name: "Tree Frog",
                image: "treefrog.jpg",
                category: "Amphibian",
                habitat: "Tropical forests and vegetation near water",
                description: "A climbing amphibian with specialized toe pads.",
                link: "animal.html?animal=tree-frog"
            },
            {
                name: "Gecko",
                image: "gecko.webp",
                category: "Reptile",
                habitat: "Forests and other warm environments",
                description: "A small lizard known for its climbing abilities.",
                link: "animal.html?animal=gecko"
            }
        ]
    },

    grassland: {
        title: "Grassland & Savanna Wildlife",
        description: "Meet animals adapted to open landscapes and seasonal environments.",
        animals: [
            {
                name: "Cheetah",
                image: "cheetah.jpg",
                category: "Mammal",
                habitat: "Open grasslands and savannas",
                description: "A fast-running predator recognized by its spotted coat.",
                link: "cheetah.html"
            },
            {
                name: "Elephant",
                image: "elephant.webp",
                category: "Mammal",
                habitat: "Grasslands, savannas, and woodlands",
                description: "An intelligent giant with a trunk and strong social bonds.",
                link: "animal.html?animal=elephant"
            },
            {
                name: "Kangaroo",
                image: "kangaroo.jpg",
                category: "Mammal",
                habitat: "Australian grasslands and open woodlands",
                description: "A marsupial known for its powerful hopping movement.",
                link: "animal.html?animal=kangaroo"
            }
        ]
    },

    marine: {
        title: "Marine Wildlife",
        description: "Explore animals that inhabit oceans, coral reefs, and other saltwater environments.",
        animals: [
            {
                name: "Clownfish",
                image: "clownfish.jpg",
                category: "Fish",
                habitat: "Tropical coral reefs",
                description: "A colorful reef fish known for its relationship with sea anemones.",
                link: "animal.html?animal=clownfish"
            },
            {
                name: "Seahorse",
                image: "seahorse.webp",
                category: "Fish",
                habitat: "Coastal waters and seagrass beds",
                description: "A unique fish with an upright swimming posture and curled tail.",
                link: "animal.html?animal=seahorse"
            },
            {
                name: "Whale Shark",
                image: "whaleshark.jpg",
                category: "Fish",
                habitat: "Warm tropical and temperate oceans",
                description: "The largest living fish, recognized by its spotted pattern.",
                link: "animal.html?animal=whale-shark"
            },
            {
                name: "Octopus",
                image: "octopus.webp",
                category: "Cephalopod",
                habitat: "Ocean floors, reefs, and rocky coastal areas",
                description: "An intelligent marine animal known for camouflage.",
                link: "animal.html?animal=octopus"
            }
        ]
    },

    freshwater: {
        title: "Wetland & Freshwater Wildlife",
        description: "Discover animals that live in or depend on freshwater habitats.",
        animals: [
            {
                name: "Bullfrog",
                image: "bullfrog.jpg",
                category: "Amphibian",
                habitat: "Ponds, lakes, and freshwater wetlands",
                description: "A large frog recognized for its deep call.",
                link: "animal.html?animal=bullfrog"
            },
            {
                name: "Newt",
                image: "newt.webp",
                category: "Amphibian",
                habitat: "Ponds, wetlands, and moist woodlands",
                description: "A small amphibian with aquatic and terrestrial life stages.",
                link: "animal.html?animal=newt"
            },
            {
                name: "Crocodile",
                image: "crocodile.jpg",
                category: "Reptile",
                habitat: "Rivers, lakes, and tropical wetlands",
                description: "A powerful semiaquatic reptile with strong jaws.",
                link: "animal.html?animal=crocodile"
            },
            {
                name: "Axolotl",
                image: "axolotl.jpg",
                category: "Amphibian",
                habitat: "Freshwater lakes and canals",
                description: "An aquatic salamander famous for its regenerative abilities.",
                link: "animal.html?animal=axolotl"
            }
        ]
    }

};

// ========================================
// DISPLAY ANIMALS FOR A SELECTED HABITAT
// ========================================

function showHabitatAnimals(habitatKey) {

    const habitat = habitatAnimals[habitatKey];

    if (!habitat) return;

    const results = document.getElementById("habitatAnimalResults");
    const grid = document.getElementById("habitatAnimalGrid");
    const title = document.getElementById("habitatResultsTitle");
    const description = document.getElementById("habitatResultsDescription");

    title.textContent = habitat.title;
    description.textContent = habitat.description;

    grid.innerHTML = "";

    habitat.animals.forEach(animal => {

        const card = document.createElement("div");

        card.className = "col-sm-6 col-lg-4 col-xl-3";

        card.innerHTML = `
            <article class="directory-card habitat-animal-card">

                <img src="${animal.image}" alt="${animal.name}">

                <div class="directory-card-body">

                    <span class="animal-type">${animal.category}</span>

                    <h3>${animal.name}</h3>

                    <p>${animal.description}</p>

                    <div class="backyard-habitat">
                        <strong>Habitat</strong>
                        <span>${animal.habitat}</span>
                    </div>

                    <a href="${animal.link}" class="card-link">
                        View Animal Profile →
                    </a>

                </div>

            </article>
        `;

        grid.appendChild(card);
    });

    results.hidden = false;

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ========================================
// HABITAT FILTER BUTTONS
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    const filterButtons = document.querySelectorAll("[data-habitat-filter]");
    const habitatCards = document.querySelectorAll(".habitat-item");
    const viewButtons = document.querySelectorAll("[data-habitat-select]");
    const clearButton = document.getElementById("clearHabitat");
    const results = document.getElementById("habitatAnimalResults");

    function filterHabitats(selectedHabitat) {

        filterButtons.forEach(button => {

            const isActive =
                button.dataset.habitatFilter === selectedHabitat;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");

        });

        habitatCards.forEach(card => {

            const matches =
                selectedHabitat === "all" ||
                card.dataset.habitat === selectedHabitat;

            card.hidden = !matches;

        });

        if (selectedHabitat === "all") {
            results.hidden = true;
        }

    }

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {
            filterHabitats(button.dataset.habitatFilter);
        });

    });

    viewButtons.forEach(button => {

        button.addEventListener("click", function() {
            const habitatKey = button.dataset.habitatSelect;

            filterHabitats(habitatKey);
            showHabitatAnimals(habitatKey);
        });

    });

    if (clearButton) {
        clearButton.addEventListener("click", function() {
            filterHabitats("all");

            document.getElementById("habitatGrid").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }

});

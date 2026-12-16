
// ========================================
// WILDLIFE EXPLORER 2.0
// EXPLORE YOUR BACKYARD
// ========================================

const regionalWildlife = {

    "new-jersey": {
        name: "New Jersey",
        description: "Discover wildlife associated with New Jersey's forests, wetlands, fields, and neighborhoods.",

        animals: [
            {
                name: "Crow",
                category: "Bird",
                image: "crow.jpg",
                habitat: "Woodlands, parks, fields, and neighborhoods",
                description: "An intelligent, adaptable bird that can be found in many New Jersey environments.",
                profile: "animal.html?animal=crow"
            },
            {
                name: "Bullfrog",
                category: "Amphibian",
                image: "bullfrog.jpg",
                habitat: "Ponds, lakes, and freshwater wetlands",
                description: "A large frog associated with freshwater habitats throughout much of the region.",
                profile: "animal.html?animal=bullfrog"
            },
            {
                name: "Tree Frog",
                category: "Amphibian",
                image: "treefrog.jpg",
                habitat: "Woodlands, wetlands, and vegetation near water",
                description: "A climbing frog that uses specialized toe pads to grip leaves and branches.",
                profile: "animal.html?animal=tree-frog"
            },
            {
                name: "Newt",
                category: "Amphibian",
                image: "newt.webp",
                habitat: "Ponds, wetlands, and moist woodlands",
                description: "A small amphibian that may use both aquatic and terrestrial habitats during its life cycle.",
                profile: "animal.html?animal=newt"
            },
            {
                name: "Falcon",
                category: "Bird",
                image: "falcon.jpg",
                habitat: "Cliffs, open spaces, and urban environments",
                description: "A bird of prey known for its excellent eyesight and agile flight.",
                profile: "animal.html?animal=falcon"
            }
        ]
    }

};

// ========================================
// DISPLAY REGIONAL WILDLIFE
// ========================================

const backyardForm = document.getElementById("backyardForm");

if (backyardForm) {

    backyardForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const locationInput =
            document.getElementById("backyardLocation").value.trim();

        const regionInput =
            document.getElementById("backyardRegion").value;

        const resultsSection =
            document.getElementById("wildlifeResults");

        const introSection =
            document.getElementById("backyardIntro");

        const grid =
            document.getElementById("backyardAnimalGrid");

        const title =
            document.getElementById("resultsTitle");

        const description =
            document.getElementById("resultsDescription");

        const count =
            document.getElementById("wildlifeCount");

        if (!regionInput || !regionalWildlife[regionInput]) {
            alert("Please select a supported region first.");
            return;
        }

        const region = regionalWildlife[regionInput];

        const displayLocation = locationInput
            ? `${region.name} · ${locationInput}`
            : region.name;

        title.textContent = `Wildlife in ${displayLocation}`;
        description.textContent = region.description;
        count.textContent = `${region.animals.length} animals`;

        grid.innerHTML = "";

        region.animals.forEach(animal => {

            const card = document.createElement("div");

            card.className = "col-sm-6 col-lg-4 col-xl-3";

            card.innerHTML = `
                <article class="directory-card backyard-animal-card">

                    <img
                        src="${animal.image}"
                        alt="${animal.name}"
                    >

                    <div class="directory-card-body">

                        <span class="animal-type">
                            ${animal.category}
                        </span>

                        <h3>${animal.name}</h3>

                        <p>${animal.description}</p>

                        <div class="backyard-habitat">
                            <strong>Possible habitat</strong>
                            <span>${animal.habitat}</span>
                        </div>

                        <a href="${animal.profile}" class="card-link">
                            Learn About This Animal →
                        </a>

                    </div>

                </article>
            `;

            grid.appendChild(card);
        });

        resultsSection.hidden = false;
        introSection.hidden = true;

        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

}

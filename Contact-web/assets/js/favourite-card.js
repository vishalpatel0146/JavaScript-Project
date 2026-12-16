
//       Favourite Card Functionality

// Step 1: Select HTML Elements

const favoriteCards = document.getElementById("favorite-cards");

const favoriteCount = document.getElementById("favorite-count");


// Step 2: Get Contacts From LocalStorage

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

const cards_count = document.getElementById("cards-count");
cards_count.innerText = `${contacts.length}`;


// Step 3: Filter Favourite Contacts

const favouriteContacts = contacts.filter((contact) => {

    return contact.favorite === true;

});


// Step 4: Display Favourite Count

favoriteCount.innerText = favouriteContacts.length;


// Step 5: Display Favourite Cards

let displayFavouriteCards = (filteredContacts = favouriteContacts) => {

    let str = "";

    filteredContacts.forEach((contact) => {

        // Generate Initials
        const nameParts = (contact.fullName || "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        const initials = nameParts.length > 1
            ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
            : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");


        // Create Contact Card
        str += `
        <article class="contact-card" data-id="${contact.id}">

            <div class="card-top-row">

                <div class="avatar-and-names">

                    <div class="initials-avatar avatar-sarah">
                        ${initials}
                    </div>

                    <div class="card-name-group">

                        <h2 class="contact-name">
                            ${contact.fullName}
                        </h2>

                        <span class="contact-designation">
                            ${contact.designation}
                        </span>

                        <span class="contact-company">
                            ${contact.company}
                        </span>

                    </div>

                </div>


                <!-- Favourite Icon -->
                <button
                    class="favorite-star active"
                    type="button"
                    aria-label="Remove from favourites"
                    title="Remove from favourites"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="#f59e0b"
                        stroke="currentColor"
                        stroke-width="2"
                        aria-hidden="true"
                    >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>

                </button>

            </div>


            <!-- Contact Details -->
            <div class="card-details-list">

                <div class="detail-item">
                    <a href="tel:${contact.mobile}">
                        ${contact.mobile}
                    </a>
                </div>

                <div class="detail-item">
                    <a href="mailto:${contact.email}">
                        ${contact.email}
                    </a>
                </div>

            </div>


            <!-- Card Actions -->
            <div class="card-actions">

                <span class="card-meta-tag">
                    Favourite ⭐
                </span>

            
            </div>

        </article>
        `;

    });


    // Show Favourite Cards
    favoriteCards.innerHTML = str;


    // Show Message If No Favourite Contacts
    if (filteredContacts.length === 0) {

        favoriteCards.innerHTML = `
            <p class="empty-state">
                Favourite contacts not found!
            </p>
        `;

    }

};


// Step 6: Initial Display

displayFavouriteCards();

// Step 7: Remove Favourite Functionality

favoriteCards.addEventListener("click", (event) => {

    const favoriteBtn = event.target.closest(".favorite-star");

    if (!favoriteBtn) return;


    // Find Selected Card
    const contactCard = favoriteBtn.closest(".contact-card");

    const contactId = contactCard.dataset.id;


    // Find Contact
    const selectedContact = contacts.find(
        contact => String(contact.id) === contactId
    );

    if (!selectedContact) return;


    // Remove From Favourite
    selectedContact.favorite = false;


    // Update LocalStorage
    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );


    // Remove Card From Favourite Page
    contactCard.remove();


    // Update Favourite Count
    favoriteCount.innerText =
        favoriteCards.querySelectorAll(".contact-card").length;


    // Show Empty Message If No Favourite Contacts
    if (favoriteCount.innerText === "0") {

        favoriteCards.innerHTML = `
            <p class="empty-state">
                No favourite contacts found!
            </p>
        `;

    }

});

// Step 1: Select Search Input
const searchInput = document.getElementById("favorite-search");

// Step 2: Add Input Event
searchInput.addEventListener("input", (event) => {

    // Get Search Keyword
    const keyword = event.target.value.trim().toLowerCase();

    // Filter Favourite Contacts
    const searchFavourite = favouriteContacts.filter((contact) => {

        return (
            (contact.fullName || "").toLowerCase().includes(keyword) ||
            (contact.company || "").toLowerCase().includes(keyword) ||
            (contact.designation || "").toLowerCase().includes(keyword) ||
            String(contact.mobile || "").toLowerCase().includes(keyword) ||
            (contact.email || "").toLowerCase().includes(keyword)
        );

    });

    // Display Matching Favourite Cards
    displayFavouriteCards(searchFavourite);

});
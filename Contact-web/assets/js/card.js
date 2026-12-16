
// document.getElementById(id) doesn't have to be written repeatedly
const $ = (id) => document.getElementById(id);


// Business data fetch
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];


// Select the container
const card_collection = document.querySelector(".cards-grid");

const cards_count = $("cards-count");
const sidebar_count = $("sidebar-count");

cards_count.innerText = contacts.length;
sidebar_count.innerText = contacts.length;

//Display Contact Cards

let displayCard = (contactList = contacts) => {

    let str = "";

    // Yaha se cards create ho rahi hain
    contactList.forEach(contact => {

        const nameParts = (contact.fullName || "").trim().split(/\s+/).filter(Boolean);

        const initials = nameParts.length > 1
            ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
            : (nameParts[0] ? nameParts[0].slice(0, 2).toUpperCase() : "CV");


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


                <!-- Favorite Button -->

                <button 
                    class="favorite-star ${contact.favorite ? "active" : ""}"
                    type="button"
                    title="Toggle Favorite"
                    aria-label="Toggle Favorite"
                    aria-pressed="${!!contact.favorite}"
                >

                    <svg 
                        viewBox="0 0 24 24"
                        fill="${contact.favorite ? "#f59e0b" : "none"}"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>

                </button>

            </div>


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


            <div class="card-actions">

                <span class="card-meta-tag">
                    URL <i class="ri-global-line"></i>
                </span>

                <a 
                    href="card-detail.html?id=${encodeURIComponent(contact.id)}"
                    class="btn btn-primary btn-sm"
                >
                    <span>View Card</span>
                </a>

            </div>

        </article>
        `;

    });

    card_collection.innerHTML = str;

};

// Initial rendering
displayCard();

//Favorite Functionality

card_collection.addEventListener("click", (event) => {

    // Step 1: Find the clicked element
    const target = event.target;

    // Step 2: Check whether favorite button was clicked
    const favoriteBtn = target.closest(".favorite-star");

    if (!favoriteBtn) return;


    // Step 3: Find the parent contact card
    const contactCard = favoriteBtn.closest(".contact-card");


    // Step 4: Get contact ID
    const contactId = contactCard.dataset.id;


    // Step 5: Find contact object using ID
    const selectedContact = contacts.find(
        contact => String(contact.id) === contactId
    );

    if (!selectedContact) return;


    // Step 6: Toggle favorite status
    selectedContact.favorite = !selectedContact.favorite;


    // Step 7: Update LocalStorage
    localStorage.setItem("contacts", JSON.stringify(contacts));


    // Step 8: Re-render all cards
    displayCard();

});

//Search Functionality

// Step 1: Select Search Input
const searchInput = $("contact-search");

// Step 2: Add Input Event
searchInput.addEventListener("input", (event) => {

    // Step 3: Get Search Keyword
    const keyword = event.target.value.trim().toLowerCase();


    // Step 4: Filter Contacts
    const searchContact = contacts.filter((contact) => {

        return (
            (contact.fullName || "").toLowerCase().includes(keyword) ||
            (contact.company || "").toLowerCase().includes(keyword) ||
            (contact.designation || "").toLowerCase().includes(keyword) ||
            String(contact.mobile || "").toLowerCase().includes(keyword) ||
            (contact.email || "").toLowerCase().includes(keyword)
        );

    });

    // Step 5: Display Matching Contacts
    displayCard(searchContact);

});


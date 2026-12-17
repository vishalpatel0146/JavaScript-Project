
//Card Detail Functionality

// Step 1: Get HTML element by ID
const $ = (id) => document.getElementById(id);

// Step 2: Fetch contacts from LocalStorage
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];


// Step 3: Get ID from URL
const urlParams = new URLSearchParams(window.location.search);

const selectedId = urlParams.get("id");


// Step 4: Find selected contact
const selectedContact = contacts.find(
    contact => String(contact.id) === selectedId
);


// Step 5: Check whether contact exists
if (!selectedContact) {

    alert("Contact not found!");
    window.location.href = "cards.html";

} else {

    const editButtons = document.querySelectorAll(".edit-card-link");

    editButtons.forEach((btn) => {

        btn.href = `edit-card.html?id=${selectedId}`;

    });


    // Step 6: Display contact information

    $("details-name").innerText = selectedContact.fullName;

    $("details-role-company").innerText =
        `${selectedContact.designation} at ${selectedContact.company}`;


    // Step 7: Display Mobile Number

    $("details-phone").innerText = selectedContact.mobile;

    // Step 8: Display Email

    $("details-email").innerText = selectedContact.email;
    $("details-email").href = `mailto:${selectedContact.email}`;


    // Step 9: Display Website

    const website = $("details-website");

    if (selectedContact.website) {

        let websiteURL = selectedContact.website;

        if (!/^https?:\/\//i.test(websiteURL)) {
            websiteURL = `https://${websiteURL}`;
        }

        website.innerText = selectedContact.website;
        website.href = websiteURL;

    } else {

        website.innerText = "Not provided";
        website.removeAttribute("href");

    }


    // Step 10: Generate Profile Initials

    const nameParts = selectedContact.fullName
        .trim()
        .split(/\s+/);

    const initials = nameParts.length > 1
        ? `${nameParts[0][0]}${nameParts[1][0]}`
        : nameParts[0].slice(0, 2);

    $("details-avatar").innerText = initials.toUpperCase();

    // Step 11: Display Selected Contact in Sidebar

    $("sidebar-name").innerText = selectedContact.fullName;

    $("sidebar-email").innerText = selectedContact.email;


    // Generate Sidebar Initials

    $("sidebar-avatar").innerText = initials.toUpperCase();

    $("details-subtitle").innerText =
        `Viewing saved credentials and follow-up history for ${selectedContact.fullName}.`;

}

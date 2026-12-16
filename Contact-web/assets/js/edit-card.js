
// Step 1: Get ID From URL

const urlParams = new URLSearchParams(window.location.search);

let editId = urlParams.get("id");


// Step 2: Get Contacts From LocalStorage

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Step 3: Find Selected Contact

let index = contacts.findIndex(ele => ele.id == editId);

// Step 4: Select HTML Elements

const $ = (id) => document.getElementById(id);

let fullName = $("edit-name");
let designation = $("edit-designation");
let company = $("edit-company");
let phone = $("edit-phone");
let email = $("edit-email");
let website = $("edit-website");


// Step 5: Show Existing Contact Details

if (index !== -1) {

  let contact = contacts[index];

  fullName.value = contact.fullName;
  designation.value = contact.designation;
  company.value = contact.company;
  phone.value = contact.mobile;
  email.value = contact.email;
  website.value = contact.website || "";

  // Sidebar Avatar Initials

  const nameParts = contact.fullName.trim().split(/\s+/);

  const initials = nameParts.length > 1
    ? `${nameParts[0][0]}${nameParts[1][0]}`
    : nameParts[0].slice(0, 2);

  $("sidebar-avatar").innerText = initials.toUpperCase();


  // Sidebar Details
  $("sidebar-name").innerText = contact.fullName;
  $("sidebar-email").innerText = contact.email;

} else {

  alert("Contact not found!");

}


// Step 6: Select Form

let editForm = $("edit-form");

// Step 7: Update Contact

const updateContact = (e) => {

  e.preventDefault();

  if (index === -1) {
    return;
  }

  let contactObj = {

    ...contacts[index],

    fullName: fullName.value.trim(),
    designation: designation.value.trim(),
    company: company.value.trim(),
    mobile: phone.value.trim(),
    email: email.value.trim(),
    website: website.value.trim()



  };

  // Update Existing Contact

  contacts[index] = contactObj;

  // Save Updated Contacts

  localStorage.setItem("contacts", JSON.stringify(contacts));

  // Redirect To Details Page

  window.location.href = `card-detail.html?id=${editId}`;

};


// Step 8: Add Submit Event

editForm.addEventListener("submit", updateContact);


// Back To Card Details

// Top Back Button
const backDetails = document.getElementById("back-details");

backDetails.addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = `card-detail.html?id=${editId}`;
});


// Bottom Cancel Buttons
const cancelButtons = document.querySelectorAll(".back-to-details");

cancelButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = `card-detail.html?id=${editId}`;
  });
});


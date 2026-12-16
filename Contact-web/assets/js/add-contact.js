
//document.getElementById(id) doesn't have to be written repeatly
const $ = (id) => document.getElementById(id);


const contact_form = $("add-card-form");// its used to select form id

//use to form validation
const validation = (person_name, designation, company, mobile, email) => {

    document.querySelectorAll(".error-badge").forEach((error) => {
        error.textContent = "";
    });

    if (person_name.length < 4) {

        document.querySelector(".error-badge.person").textContent = "Name too short";
        return 0;
    }

    if (designation.length < 4) {

        document.querySelector(".error-badge.designation").textContent = "Designation too short";
        return 0;
    }

    if (company.length < 3) {

        document.querySelector(".error-badge.company").textContent = "Company name too short";
        return 0;
    }

    if (!/^\d{6,10}$/.test(mobile)) {
        document.querySelector(".error-badge.phone").textContent = "Enter 10 digits only";
        return 0;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.querySelector(".error-badge.email").textContent =
            "Invalid email";
        return 0;
    }

    return 1; // All validations passed
    //  return 0; // All validations passed
}

//previous data fetch   
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];//text-> actual type -> convert -> JSON.parse

const cards_count = document.getElementById("cards-count");
cards_count.innerText = `${contacts.length}`;

// Execute formHandle function when form is submitted
const formHandle = (e) => {

    e.preventDefault();

    //get value from the user
    let person_name = $("person-name").value;
    let designation = $("designation").value;
    let company = $("company").value;
    let mobile = $("phone").value;
    let email = $("email").value;
    let website = $("website").value;

    let return_value = validation(person_name, designation, company, mobile, email);

    if (return_value == 0) {
        return;
    }

    //storage -> ready -> {}->wrap karte h 
    let contact_obj = {
        id: Date.now(),
        fullName: person_name,
        designation: designation,
        company,
        mobile,
        email,
        website
    }

    //array
    contacts.push(contact_obj);

    //storage save 
    localStorage.setItem("contacts", JSON.stringify(contacts));//key, value -> onject accept -> JSON -> Text

    contact_form.reset();

}

//submit events is execute when called
contact_form.addEventListener('submit', formHandle);    

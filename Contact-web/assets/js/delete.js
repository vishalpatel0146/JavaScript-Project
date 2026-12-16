
//       Delete Card Functionality
(() => {
    
    // Step 1: Get contacts from LocalStorage
    
    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    

    const sidebar_count = document.getElementById("sidebar-count");
    sidebar_count.innerText = contacts.length;

    // Step 2: Get ID from URL

    const selectedId = new URLSearchParams(window.location.search).get("id");

    // Step 3: Select HTML elements

    const deleteBtn = document.getElementById("delete-btn");

    const modal = document.getElementById("delete-modal-overlay");

    const cancelBtn = document.getElementById("cancel-delete-btn");

    const confirmBtn = document.getElementById("confirm-delete-btn");


    // Step 4: Open Modal

    if (!deleteBtn || !modal || !cancelBtn || !confirmBtn) {
        console.error("Delete functionality elements not found!");
        return;
    }


    deleteBtn.addEventListener("click", () => {

        if (!selectedId) {
            alert("Contact ID not found!");
            return;
        }

        modal.hidden = false;
        modal.classList.add("is-open");

    });

    // Step 5: Cancel Delete

    cancelBtn.addEventListener("click", () => {

        modal.classList.remove("is-open");
        modal.hidden = true;

    });

    // Step 6: Confirm Delete

    confirmBtn.addEventListener("click", () => {

        const updatedContacts = contacts.filter(
            contact => String(contact.id) !== selectedId
        );

        if (updatedContacts.length === contacts.length) {
            alert("Contact not found!");
            return;
        }

        localStorage.setItem(
            "contacts",
            JSON.stringify(updatedContacts)
        );

        window.location.href = "cards.html";

    });

})();


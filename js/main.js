var contactName = document.getElementById("contactName");
var contactNumber = document.getElementById("contactNumber");
var contactMail = document.getElementById("contactMail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var isFav = document.getElementById("isFav");
var emergencyContact = document.getElementById("emergencyContact");
var favContactsList = document.getElementById("favContactsList");
var emergencyContactsList = document.getElementById("emergencyContactsList");

var favContactsNumber = document.getElementById("favContactsNumber");
var emergencyContactsNumber = document.getElementById("emergencyContactsNumber");

var totalContacts = document.getElementById("totalContacts")
var favIcon = document.getElementsByClassName("favorite-star");

var saveBtn = document.getElementById("saveContact");
var rowData = document.getElementById("rowData");

var contactList = [];
var favContacts = [];
var emergencyContacts = [];
var updateContact;

saveBtn.addEventListener("click", function () { addContact() })

if (localStorage.getItem("contacts") !== null) {

    contactList = JSON.parse(localStorage.getItem("contacts"))
    displayContact()
    // addFav()
}

function addContact() {

    if (validateContact(contactName) && validateContact(contactNumber) 
        && validateContact(contactMail) && !isDuplicate(contactNumber.value)) {

        contact = {
            name: contactName.value,
            number: contactNumber.value,
            mail: contactMail.value,
            address: contactAddress.value,
            group: contactGroup.value,
            notes: contactNotes.value,
            isFav: isFav.checked,
            emergency: emergencyContact.checked,
        }
    
        contactList.push(contact)
        localStorage.setItem("contacts", JSON.stringify(contactList))
        clearForm()
        displayContact()
        console.log(contactList)

        Swal.fire({
            title: "Added!",
            icon: "success",
            text: "Contact has been added successfully.",
            showConfirmButton: false,
            timer: 2000
    });
    }

}

function clearForm() {
    contactName.value = null;
    contactNumber.value = null;
    contactMail.value = null;
    contactAddress.value = null;
    contactGroup.value = null;
    contactNotes.value = null;
    isFav.checked = false;
    emergencyContact.checked = false;
}

function displayContact() {

    var box = "";

    for (var i = 0; i < contactList.length; i++) {
        box += `   <div class="col-6">
                                    <div class="card contact-card d-flex row-gap-3">
                                        <div class="card-heading d-flex align-items-center column-gap-3 px-4 pt-4">
                                            <div class="avatar p-3 text-white text-capitalize position-relative">EM
                                                <span class="pulse d-none align-items-center justify-content-center text-white rounded-circle position-absolute"><i class="fa-solid fa-heart-pulse"></i></span>
                                                <span class="star d-none align-items-center justify-content-center text-white rounded-circle position-absolute"><i class="fa-solid fa-star"></i></span>
                                            </div>
                                            <div class="d-flex flex-column">
                                                <h2 class="mb-1 text-capitalize">${contactList[i].name}</h2>
                                                <span class="p-number d-flex align-items-center column-gap-2"><span
                                                        class="icon d-flex align-items-center justify-content-center"><i
                                                            class="fa-solid fa-phone"></i></span>${contactList[i].number}</span>
                                            </div>
                                        </div>
                                        <div class="card-body d-flex flex-column row-gap-2 px-4">
                                            <span class=" d-flex align-items-center column-gap-2"><span
                                                    class="mail icon d-flex align-items-center justify-content-center"><i
                                                        class="fa-solid fa-envelope"></i></span>${contactList[i].mail}</span>
                                            <span class=" d-flex align-items-center column-gap-2"><span
                                                    class="address icon d-flex align-items-center justify-content-center"><i
                                                        class="fa-solid fa-location-dot"></i></span>${contactList[i].address}</span>
                                            <div class="other d-flex align-items-center pt-2 column-gap-2">
                                                <span class="group py-1 px-2 rounded-2">${contactList[i].group ?
                contactList[i].group : ""}</span>
                                                <span class="emergency py-1 px-2 rounded-2 d-none"><i
                                                        class="fa-solid fa-heart-pulse"></i>Emergency</span>
                                            </div>
                                        </div>
                                        <div class="card-footer">
                                            <div class=" d-flex justify-content-between align-items-center">
                                                <div class="d-flex align-items-center column-gap-2">
                                                    <a title="Call" href="tel:${contactList[i].number}"
                                                        class="phone icon align-items-center d-flex justify-content-center"><i
                                                            class="fa-solid fa-phone"></i></a>
                                                    <a title="Email" href="mailto:${contactList[i].mail}"
                                                        class="mail icon align-items-center justify-content-center d-flex"><i
                                                            class="fa-solid fa-envelope"></i></a>
                                                </div>
                                                <div class="d-flex">
                                                    <div class = "stars d-flex">
                                                        <button class="favorite-star d-block" title="Favorite"><i class="fa-regular fa-star" onclick="addFav()"></i></button>
                                                        <button class="fav-checked d-none"><i class="fa-solid fa-star"></i></button>
                                                    </div>

                                                    <div class= "hearts d-flex" >
                                                    <button class="emergency" title="Emergency"><i class="fa-regular fa-heart"></i></button>
                                                    <button class="emergency-checked d-none"><i class="fa-solid fa-heart-pulse"></i></button>
                                                    </div>

                                                    <button class="edit" onclick="setContactForUpdate(${i}) title="Edit" ><i class="fa-solid fa-pen"></i></button>
                                                    <button class="delete" onclick="deleteContact(${i})" title="Delete"><i class="fa-solid fa-trash"></i></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div> `
    }

    rowData.innerHTML = box;

    totalContacts.innerHTML = contactList.length

}

function validateContact (input) {

    var regex = {
        contactName: /^[a-zA-Z ]{2,50}$/, 
        contactNumber : /^(?:\+20|0020)?0?1[0125][0-9]{8}$/, 
    }
    
    var errorTitle = {
        contactName: "Missing Name", 
        contactNumber : "Missing Phone", 
    }
    
    var errorMessage = {
        contactName: "Please enter a name for the contact!", 
        contactNumber : "Please enter a phone number!", 
    }

    var invalidTitle = {
        contactName: "Invalid Name", 
        contactNumber : "Invalid Phone", 
        contactMail : "Invalid Email"
    }

    var invalidMessage = {
        contactName: "Name should contain only letters and spaces (2-50 characters)", 
        contactNumber : "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)", 
        contactMail : "Please enter a valid email address"
    }

    if (input.id === "contactName" || input.id === "contactNumber") {

        if (input.value === "") {
            Swal.fire({
                title: `${errorTitle[input.id]}`,
                text: `${errorMessage[input.id]}`,
                icon: "error"
                });
        return false; 
        }
    
        if (!regex[input.id].test(input.value.trim())) {
            Swal.fire({
                title: `${invalidTitle[input.id]}`,
                text: `${invalidMessage[input.id]}`,
                icon: "error"
                });
        return false;
        }

    return true; 

    }

}

function validateInput (element) {

var regex = {
        contactName: /^[a-zA-Z ]{2,50}$/, 
        contactNumber : /^(002|\+2)?01[0125][0-9]{8}$/, 
        contactMail : /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ,
}

    if (regex[element.id].test(element.value)) {
        
        element.classList.remove("is-invalid");
        element.nextElementSibling.classList.add("d-none")
    }
    else {
        element.classList.add("is-invalid");
        element.nextElementSibling.classList.remove("d-none")
    }

}

function isDuplicate (phoneNumber) {
    var isDuplicate = contactList.find((con) => con.contactNumber === phoneNumber)
    return Boolean(isDuplicate)
}

function deleteContact(deletedIndex) {

    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${contactList[deletedIndex].name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#C62222",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed) 
            contactList.splice(deletedIndex, 1)
            localStorage.setItem("contacts", JSON.stringify(contactList))
            displayContact()
            Swal.fire({
            title: "Deleted!",
            text: "Contact has been deleted.",
            showConfirmButton: false,
            timer: 2000,
            icon: "success"
        });
});
}

// function setContactForUpdate(updatedIndex) {

//     updateContact = updatedIndex;

//     // openModal()
//     contactName.value = contactList[updatedIndex].name;
//     contactNumber.value = contactList[updatedIndex].number;
//     contactMail.value = contactList[updatedIndex].mail;
//     contactAddress.value = contactList[updatedIndex].address;
//     contactGroup.value = contactList[updatedIndex].group;
//     contactNotes.value = contactList[updatedIndex].notes;
//     isFav.checked = false;
//     emergencyContact.checked = false;
// }

// function updateContact() {

//     contactList[updateContact].name = contactName.value
//     contactList[updateContact].number = contactNumber.value
//     contactList[updateContact].mail = contactMail.value
//     contactList[updateContact].address = contactAddress.value
//     contactList[updateContact].group = contactGroup.value
//     contactList[updateContact].notes = contactNotes.value
//     contactList[updateContact].isFav = isFav.checked
//     contactList[updateContact].emergency = emergencyContact.checked

//     displayContact();
//     localStorage.setItem("contacts", JSON.stringify(contactList));

// }

// function openModal () {
    
//     var myModal = document.getElementById("exampleModal"); 
//     const modalInstance = bootstrap.Modal.getInstance(modalElement);
//     if (modalInstance) {
//   modalInstance.show();
// }
// }


// function addFav() {

//     for (var i = 0; i < contactList.length; i++) {

//         if (contactList[i].isFav) {

//             favContacts.push(contactList[i])
//         }
//     }


//     var box = ""

//     for (var i = 0; i < favContacts.length; i++) {
//         box += `<div class="fav-contact p-3 d-flex align-items-center justify-content-between">
//                                 <div class="d-flex align-items-center column-gap-2">
//                                     <div class="avatar p-2 text-white text-capitalize">EM</div>
//                                     <div class="d-flex flex-column">
//                                         <span class="name">${contactList[i].name}</span>
//                                         <span class="number">${contactList[i].number}</span>
//                                     </div>
//                                 </div>
//                                 <a href="tel:${contactList[i].number}" class="d-flex align-items-center justify-content-center"><i
//                                         class="fa-solid fa-phone"></i></a>
//                             </div>`

//     }

//     favContactsList.innerHTML = box
//     favContactsNumber.innerHTML = favContacts.length

// }




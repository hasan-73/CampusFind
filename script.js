var selectedClaimItemIndex = null;
function getItems() {
    return JSON.parse(localStorage.getItem("items")) || [];
}

function saveItems(items) {
    localStorage.setItem("items", JSON.stringify(items));
}

var currentFilter = "All";

function getItems() {
    return JSON.parse(localStorage.getItem("items")) || [];
}

function saveItems(items) {
    localStorage.setItem("items", JSON.stringify(items));
}

function setFilter(type) {
    currentFilter = type;
    displayItems();
}

var currentFilter = "All";

function getItems() {
    return JSON.parse(localStorage.getItem("items")) || [];
}

function saveItems(items) {
    localStorage.setItem("items", JSON.stringify(items));
}

function setFilter(type) {
    currentFilter = type;
    displayItems();
}

function displayItems() {

    var originalItems = getItems();
var items = originalItems.slice();

var itemList = document.getElementById("itemList");

var search = document.getElementById("search").value.toLowerCase();

var categoryFilter = document.getElementById("categoryFilter").value;

var statusFilter = document.getElementById("statusFilter").value;

var sortOrder = document.getElementById("sortItems").value;

    itemList.innerHTML = "";

// Sort items by date
items.sort(function(a, b) {

    if (sortOrder === "newest") {
        return new Date(b.date || 0) - new Date(a.date || 0);
    } else {
        return new Date(a.date || 0) - new Date(b.date || 0);
    }

});

var foundItems = 0;

    items.forEach(function(item) {
    var index = originalItems.findIndex(function(savedItem) {
        return savedItem === item;
    });

        if (
    (currentFilter === "All" || item.type === currentFilter) &&

    (categoryFilter === "All" || item.category === categoryFilter) &&

    (statusFilter === "All" ||
    (statusFilter === "Returned" && item.returned) ||
    (statusFilter === "Active" && !item.returned)) &&

    (
        item.name.toLowerCase().includes(search) ||
        item.location.toLowerCase().includes(search)
    )
) {

            foundItems++;

            var newItem = document.createElement("div");
            newItem.className = "item";

            var heading = document.createElement("h3");
            heading.textContent = item.name;

            var type = document.createElement("p");
            type.textContent = "Type: " + item.type;

            var category = document.createElement("p");
category.textContent = "Category: " + (item.category || "Not specified");

            var location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            var contact = document.createElement("p");

contact.textContent = "Contact Number: " +
    (item.contactNumber || "Not provided");

var date = document.createElement("p");

date.textContent = "Date: " +
    (item.date || "Not provided");

            var description = document.createElement("p");
            description.textContent = "Description: " + item.description;

            newItem.appendChild(heading);
            newItem.appendChild(type);
            newItem.appendChild(category);
            newItem.appendChild(location);
            newItem.appendChild(contact);
newItem.appendChild(date);
            newItem.appendChild(description);
            if (item.image) {

    var image = document.createElement("img");

    image.src = item.image;
    image.alt = item.name;

    newItem.appendChild(image);

}
var status = document.createElement("p");

status.textContent = "Status: " +
    (item.returned ? "Returned" : "Active");

if (item.returned) {
    status.className = "returned";
}

newItem.appendChild(status);

if (!item.returned) {

    var returnButton = document.createElement("button");

    returnButton.textContent = "Mark as Returned";
    returnButton.className = "return-btn";

    returnButton.onclick = function() {
        markReturned(index);
    };

    newItem.appendChild(returnButton);

}

var deleteButton = document.createElement("button");

deleteButton.textContent = "Delete Report";
deleteButton.className = "delete-btn";

deleteButton.onclick = function() {
    deleteItem(index);
};

var detailsButton = document.createElement("button");
detailsButton.textContent = "View Details";
detailsButton.onclick = function() {
    viewItemDetails(index);
};

newItem.appendChild(deleteButton);
newItem.appendChild(detailsButton);

if (item.type === "Found" && !item.returned) {

    var claimButton = document.createElement("button");

    claimButton.textContent = "Request to Claim";

    claimButton.onclick = function() {
        openClaimForm(index);
    };

    newItem.appendChild(claimButton);
}

            itemList.appendChild(newItem);
        }

    });

   if (foundItems === 0) {
    itemList.textContent = "No items found.";
}

displayDashboard();

}

document.getElementById("search").addEventListener("input", displayItems);

document.getElementById("categoryFilter").addEventListener("change", displayItems);

document.getElementById("statusFilter").addEventListener("change", displayItems);

document.getElementById("sortItems").addEventListener("change", displayItems);

displayItems();

document.getElementById("itemForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("itemName").value.trim();
    var type = document.getElementById("itemType").value;
    var category = document.getElementById("itemCategory").value;
    var location = document.getElementById("location").value.trim();
    var contactNumber = document.getElementById("contactNumber").value.trim();
    var date = document.getElementById("itemDate").value;
    var description = document.getElementById("description").value.trim();

    var imageFile = document.getElementById("itemImage").files[0];

    if (imageFile && imageFile.size > 1024 * 1024) {
        alert("Please select an image smaller than 1 MB.");
        return;
    }

    function saveNewItem(imageData) {

        var items = getItems();

        var newItem = {
            name: name,
            type: type,
            category: category,
            location: location,
            contactNumber: contactNumber,
            date: date,
            description: description,
            image: imageData,
            returned: false
        };

        items.push(newItem);

        try {
            saveItems(items);
        } catch (error) {
            alert("Could not save the report. Try a smaller image.");
            return;
        }

        alert("Report submitted successfully!");

        document.getElementById("itemForm").reset();

        displayItems();

    }

    if (imageFile) {

        var reader = new FileReader();

        reader.onload = function() {
            saveNewItem(reader.result);
        };

        reader.onerror = function() {
            alert("Could not read the selected image.");
        };

        reader.readAsDataURL(imageFile);

    } else {
        saveNewItem("");
    }

});

document.getElementById("claimForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var claims = JSON.parse(localStorage.getItem("claims")) || [];
    var items = getItems();

    var selectedItem = items[selectedClaimItemIndex];

    var newClaim = {
        id: Date.now(),
        itemName: selectedItem.name,
        itemCategory: selectedItem.category,
        itemLocation: selectedItem.location,
        claimantName: document.getElementById("claimName").value,
        contactNumber: document.getElementById("claimContact").value,
        reason: document.getElementById("claimReason").value,
        status: "Pending",
        submittedAt: new Date().toLocaleDateString()
    };

    claims.push(newClaim);
    localStorage.setItem("claims", JSON.stringify(claims));

    alert("Your claim request has been submitted successfully!");

    closeClaimForm();
    displayDashboard();
});

function markReturned(index) {

    var items = getItems();

    items[index].returned = true;

    saveItems(items);

    displayItems();

    alert("Item marked as returned!");

}

function deleteItem(index) {

    var answer = confirm("Are you sure you want to delete this report?");

    if (answer) {

        var items = getItems();

        items.splice(index, 1);

        saveItems(items);

        displayItems();

    }

}

function viewItemDetails(index) {

    var items = getItems();
    var item = items[index];

    var modalDetails = document.getElementById("modalDetails");
    var modal = document.getElementById("itemModal");

    modalDetails.innerHTML = "";

    var title = document.createElement("h2");
    title.textContent = item.name;

    modalDetails.appendChild(title);

    if (item.image) {
        var image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.style.width = "100%";
        image.style.maxHeight = "250px";
        image.style.objectFit = "contain";

        modalDetails.appendChild(image);
    }

    var details = [
        "Type: " + item.type,
        "Category: " + (item.category || "Not specified"),
        "Location: " + item.location,
        "Contact: " + (item.contactNumber || "Not provided"),
        "Date: " + (item.date || "Not specified"),
        "Description: " + (item.description || "No description"),
        "Status: " + (item.returned ? "Returned" : "Active")
    ];

    details.forEach(function(detail) {
        var paragraph = document.createElement("p");
        paragraph.textContent = detail;
        modalDetails.appendChild(paragraph);
    });

    modal.style.display = "block";
}

function openClaimForm(index) {
    selectedClaimItemIndex = index;
    document.getElementById("claimModal").style.display = "block";
}

function closeClaimForm() {
    document.getElementById("claimModal").style.display = "none";
    document.getElementById("claimForm").reset();
    selectedClaimItemIndex = null;
}

function closeItemDetails() {
    document.getElementById("itemModal").style.display = "none";
}
function displayDashboard() {

    var items = getItems();

    var claims = JSON.parse(localStorage.getItem("claims")) || [];

    var totalReports = items.length;

    var lostItems = items.filter(function(item) {
        return item.type === "Lost";
    }).length;

    var foundItems = items.filter(function(item) {
        return item.type === "Found";
    }).length;

    var returnedItems = items.filter(function(item) {
        return item.returned === true;
    }).length;

    var pendingClaimsCount = claims.filter(function(claim) {
        return claim.status === "Pending";
    }).length;

    document.getElementById("totalReports").textContent = totalReports;

    document.getElementById("lostCount").textContent = lostItems;

    document.getElementById("foundCount").textContent = foundItems;

    document.getElementById("returnedCount").textContent = returnedItems;

    document.getElementById("pendingClaims").textContent = pendingClaimsCount;

    var recentReports = document.getElementById("recentReports");

    recentReports.innerHTML = "";

    if (items.length === 0) {
        recentReports.textContent = "No reports available yet.";
        return;
    }
    var recentItems = items.slice(-5).reverse();

    recentItems.forEach(function(item) {

        var reportCard = document.createElement("div");

        reportCard.className = "recent-report-card";

        var name = document.createElement("h4");
        name.textContent = item.name;

        var type = document.createElement("p");
        type.textContent = "Type: " + item.type;

        var location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        var status = document.createElement("p");
        status.textContent = "Status: " +
            (item.returned ? "Returned" : "Active");

        reportCard.appendChild(name);
        reportCard.appendChild(type);
        reportCard.appendChild(location);
        reportCard.appendChild(status);

        recentReports.appendChild(reportCard);

    });
    displayClaimRequests();
}

function showPage(pageId) {

    var pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    var selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }
}
showPage("home");

function displayClaimRequests() {
    var claims = JSON.parse(localStorage.getItem("claims")) || [];
    var claimRequests = document.getElementById("claimRequests");

    claimRequests.innerHTML = "";

    if (claims.length === 0) {
        claimRequests.innerHTML = "<p>No claim requests yet.</p>";
        return;
    }

    claims.forEach(function(claim) {
        var claimCard = document.createElement("div");
        claimCard.className = "claim-card";

        claimCard.innerHTML = `
            <h4>${claim.itemName}</h4>
            <p><strong>Claimant:</strong> ${claim.claimantName}</p>
            <p><strong>Contact:</strong> ${claim.contactNumber}</p>
            <p><strong>Reason:</strong> ${claim.reason}</p>
            <p><strong>Submitted:</strong> ${claim.submittedAt}</p>
            <p><strong>Status:</strong> ${claim.status}</p>
        `;
if (claim.status === "Pending") {
    var approveButton = document.createElement("button");
    approveButton.textContent = "Approve";
    approveButton.onclick = function() {
        updateClaimStatus(claim.id, "Approved");
    };

    var rejectButton = document.createElement("button");
    rejectButton.textContent = "Reject";
    rejectButton.onclick = function() {
        updateClaimStatus(claim.id, "Rejected");
    };

    claimCard.appendChild(approveButton);
    claimCard.appendChild(rejectButton);
}
        claimRequests.appendChild(claimCard);
    });
}
function updateClaimStatus(claimId, newStatus) {
    var claims = JSON.parse(localStorage.getItem("claims")) || [];

    var updatedClaims = claims.map(function(claim) {
        if (claim.id === claimId) {
            claim.status = newStatus;
        }
        return claim;
    });

    localStorage.setItem("claims", JSON.stringify(updatedClaims));

    displayClaimRequests();
    displayDashboard();
}
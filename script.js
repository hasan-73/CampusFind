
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

    var items = getItems();

    var itemList = document.getElementById("itemList");

    var search = document.getElementById("search").value.toLowerCase();

    itemList.innerHTML = "";

    var foundItems = 0;

    items.forEach(function(item, index) {

        if (
            (currentFilter === "All" || item.type === currentFilter) &&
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

            var location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            var description = document.createElement("p");
            description.textContent = "Description: " + item.description;

            newItem.appendChild(heading);
            newItem.appendChild(type);
            newItem.appendChild(location);
            newItem.appendChild(description);

            itemList.appendChild(newItem);
        }

    });

    if (foundItems === 0) {
        itemList.textContent = "No items found.";
    }

}

document.getElementById("search").addEventListener("input", displayItems);

displayItems();

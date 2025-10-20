function setSelectedOptionsFromQueryString() {
    const urlParams = new URLSearchParams(window.location.search);

    const categorySelect = document.getElementById("categorySelect");
    const sortBySelect = document.getElementById("sortBySelect");
    const orderBySelect = document.getElementById("orderBySelect");

    function setSelectedOption(selectElement, queryParam) {
        const value = urlParams.get(queryParam);
        if (value !== null) {
            Array.from(selectElement.options).forEach(option => {
                option.selected = false;
            });

            const matchingOption = Array.from(selectElement.options).find(option => option.value === value);
            if (matchingOption) {
                matchingOption.selected = true;
            }
        }
    }

    setSelectedOption(categorySelect, "category");
    setSelectedOption(sortBySelect, "sort");
    setSelectedOption(orderBySelect, "order");
}

function initializeSelectListeners(containerSelector) {
    const container = document.querySelector(containerSelector);

    if (!container) {
        console.error(`Container not found: ${containerSelector}`);
        return;
    }

    const selects = container.querySelectorAll("select");

    function updateQueryAndRefresh(name, value) {
        const urlParams = new URLSearchParams(window.location.search);

        if (value && value.trim() !== "") {
            urlParams.set(name, value);
        } else {
            urlParams.delete(name);
        }

        const newPath = window.location.pathname.split('/')[1];

        const queryString = urlParams.toString();
        const newUrl = queryString ? `/${newPath}/?${queryString}` : `/${newPath}/`;

        window.location.href = newUrl;
    }

    selects.forEach(select => {
        select.addEventListener("change", event => {
            const target = event.target;
            const name = target.name;
            const value = target.value;

            updateQueryAndRefresh(name, value);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setSelectedOptionsFromQueryString();
    initializeSelectListeners(".search-options");
});

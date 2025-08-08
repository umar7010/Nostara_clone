// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    const products = document.querySelectorAll(".item");

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener("change", filterProducts);
    });

    function filterProducts() {
        // Get all selected values by category
        const selected = {
            occasion: getCheckedValues(["Summer", "Party", "Beach"]),
            color: getCheckedValues(["Red", "Blue", "White", "Green"]),
            arrival: getCheckedValues(["New", "Old"])
        };

        products.forEach(product => {
            const matchesOccasion = selected.occasion.length === 0 || selected.occasion.includes(product.dataset.occasion);
            const matchesColor = selected.color.length === 0 || selected.color.includes(product.dataset.color);
            const matchesArrival = selected.arrival.length === 0 || selected.arrival.includes(product.dataset.arrival);

            if (matchesOccasion && matchesColor && matchesArrival) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    }

    function getCheckedValues(valuesList) {
        return valuesList.filter(value => {
            const checkbox = Array.from(checkboxes).find(cb => cb.nextElementSibling.textContent === value);
            return checkbox && checkbox.checked;
        });
    }
});

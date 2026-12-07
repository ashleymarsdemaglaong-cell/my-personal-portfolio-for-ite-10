
const search = document.getElementById("search");

const activities = document.querySelectorAll(
    ".project-card"
);

if (search) {

    search.addEventListener("input", function() {

        const keyword = search.value.toLowerCase();

        activities.forEach(function(activity) {

            const text = activity.textContent.toLowerCase();

            if (text.includes(keyword)) {
                activity.style.display = "";
            } else {
                activity.style.display = "none";
            }

        });

    });

}
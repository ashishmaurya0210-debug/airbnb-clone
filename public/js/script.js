// Bootstrap form validation: stop invalid forms from being submitted and show the messages.
document.querySelectorAll(".needs-validation").forEach((form) => {
    form.addEventListener("submit", (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        form.classList.add("was-validated");
    });
});

// The star rating starts on a hidden "no rating" option. Treat that as an unanswered field.
const noRating = document.querySelector(".input-no-rate");
if (noRating) {
    const checkRating = () => noRating.setCustomValidity(noRating.checked ? "Please pick a star rating." : "");
    noRating.form.addEventListener("change", checkRating);
    checkRating();
}

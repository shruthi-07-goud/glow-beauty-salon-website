function toggleGallery() {

    const gallery = document.getElementById("gallerySection");

    if (gallery.style.display === "grid") {
        gallery.style.display = "none";
    } else {
        gallery.style.display = "grid";
    }

}

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("appointmentForm");
    const blastMessage = document.getElementById("blast-message");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            blastMessage.classList.add("show");

            setTimeout(function () {
                blastMessage.classList.remove("show");
            }, 3000);

            form.reset();

        });

    }

});
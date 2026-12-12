
document.querySelectorAll(".photo-gallery img").forEach((img) => {
    function checkOrientation() {
        if (img.naturalHeight > img.naturalWidth) {
            img.classList.add("portrait");
        }
    }

    if (img.complete) {
        checkOrientation();
    } else {
        img.addEventListener("load", checkOrientation);
    }
});

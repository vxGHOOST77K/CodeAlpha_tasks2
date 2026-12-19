
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filters button");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const counter = document.getElementById("counter");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;
let visibleImages = [];

// Update visible images
function updateImages() {
    visibleImages = [...galleryItems].filter(
        item => !item.classList.contains("hide")
    );
}

// Open lightbox
function openLightbox(index) {
    updateImages();

    currentIndex = index;
    showImage();

    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
}

// Display selected image
function showImage() {
    const img = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    counter.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}

// Next image
function nextImage() {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
}

// Previous image
function previousImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
}

// Gallery click events
galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateImages();

        const index = visibleImages.indexOf(item);
        openLightbox(index);
    });
});

// Filter categories
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

        updateImages();
    });
});

// Navigation buttons
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);
closeBtn.addEventListener("click", closeLightbox);

// Close when clicking background
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") nextImage();

    if (event.key === "ArrowLeft") previousImage();

    if (event.key === "Escape") closeLightbox();

});

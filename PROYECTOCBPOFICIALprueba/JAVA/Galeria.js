function showMore(button) {
    const grid = button.previousElementSibling;
    const extraImages = grid.querySelectorAll('.extra');
    
    const isHidden = extraImages[0].classList.contains('hidden');

    if (isHidden) {
        extraImages.forEach(img => {
            img.classList.remove('hidden');
        });
        
        
        
        button.innerText = "OCULTAR";
    } else {
        extraImages.forEach(img => {
            img.classList.add('hidden');
        });
        button.innerText = "VER MAS";
        
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}


let currentGalleryImages = [];
let currentIndex = 0; 

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("imgFull");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close-modal");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function openModal(clickedImage) {
    const galleryGrid = clickedImage.closest('.gallery-grid');
    
    currentGalleryImages = Array.from(galleryGrid.querySelectorAll('img'));
    
    currentIndex = currentGalleryImages.indexOf(clickedImage);
    
    modal.style.display = "flex";
    updateModalContent();
}

function updateModalContent() {
    const imageSource = currentGalleryImages[currentIndex];
    modalImg.src = imageSource.src;
    captionText.innerHTML = imageSource.alt;
}

function changeImage(direction) {
    currentIndex += direction;
    
    if (currentIndex >= currentGalleryImages.length) {
        currentIndex = 0;
    }
    if (currentIndex < 0) {
        currentIndex = currentGalleryImages.length - 1;
    }
    
    modalImg.style.opacity = 0;
    setTimeout(() => {
        updateModalContent();
        modalImg.style.opacity = 1;
    }, 100);
}


document.addEventListener('click', function (e) {
    if (e.target.tagName === 'IMG' && e.target.closest('.gallery-grid')) {
        openModal(e.target);
    }
});

prevBtn.addEventListener('click', () => changeImage(-1)); 
nextBtn.addEventListener('click', () => changeImage(1));

closeBtn.addEventListener('click', () => modal.style.display = "none");

modal.addEventListener('click', function(e) {
    if (e.target === modal || e.target === document.querySelector('.modal-box')) {
         modal.style.display = "none";
    }
});

document.addEventListener('keydown', function(e) {
    if (modal.style.display === "flex") {
        if (e.key === "ArrowRight") changeImage(1);
        if (e.key === "ArrowLeft") changeImage(-1);
        if (e.key === "Escape") modal.style.display = "none";
    }
});
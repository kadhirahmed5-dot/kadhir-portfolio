document.addEventListener("DOMContentLoaded", function() {
    // 1. Set Active Link Highlight in Header Navbar
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-links a");
    
    navLinks.forEach(link => {
        if(link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }
    });

    // 2. Interactive Feature: Dynamic Garage Choice (on index.html)
    const garageBtn = document.getElementById("reveal-btn");
    if(garageBtn) {
        garageBtn.addEventListener("click", function() {
            const displayDiv = document.getElementById("garage-pick-display");
            displayDiv.innerHTML = `
                <div style="margin-top:20px; padding:15px; background:#2a2a2a; border-radius:5px; border-left:4px solid #ff3333;">
                    <h3>🔥 Khadir's Pick: Koenigsegg Jesko Absolut</h3>
                    <p>With a theoretical top speed of over 330 mph powered by a twin-turbo V8, this represents the absolute peak of modern automotive engineering engineering.</p>
                </div>
            `;
        });
    }

    // 3. Interactive Feature: Photo Gallery Switcher (on gallery.html)
    const galleryImg = document.getElementById("gallery-img");
    const galleryTitle = document.getElementById("gallery-title");
    
    // Array of car image URLs and titles
    const carImages = [
        { url: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80", title: "Audi R8 V10 Performance" },
        { url: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80", title: "Porsche 911 GT3 RS" },
        { url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80", title: "Mercedes-AMG GT Black Series" }
    ];
    
    let currentImgIndex = 0;
    const nextBtn = document.getElementById("next-photo-btn");
    
    if(nextBtn && galleryImg) {
        nextBtn.addEventListener("click", function() {
            currentImgIndex = (currentImgIndex + 1) % carImages.length;
            galleryImg.src = carImages[currentImgIndex].url;
            galleryTitle.textContent = carImages[currentImgIndex].title;
        });
    }

    // 4. Form Submission Alert (on contact.html)
    const contactForm = document.getElementById("carContactForm");
    if(contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const name = document.getElementById("name").value;
            alert(`Thank you, ${name}! Khadir Ahmed has received your inquiry. We will contact you back regarding your dream machine shortly.`);
            contactForm.reset();
        });
    }
});
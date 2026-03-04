/**
 * Gushwork - Premium HDPE Pipes Landing Page
 * JavaScript functionality for sticky header, carousel, zoom, and FAQ
 */

// ============================================
// STICKY HEADER FUNCTIONALITY
// Shows header when scrolling past hero, hides when scrolling back up
// ============================================

const navbar = document.getElementById("navbar");
const heroSection = document.querySelector(".hero");

let lastScrollY = 0;
let ticking = false;

function updateStickyHeader() {
  const heroHeight = heroSection.offsetHeight;
  const scrollY = window.scrollY;
  
  // When scrolled past hero section - show sticky header
  if (scrollY > heroHeight) {
    navbar.classList.add("sticky", "visible");
  } else {
    navbar.classList.remove("sticky", "visible");
  }
  
  // Hide header when scrolling back up (past hero section)
  if (scrollY < lastScrollY && scrollY > heroHeight) {
    navbar.classList.add("visible");
  } else if (scrollY > lastScrollY && scrollY > heroHeight) {
    navbar.classList.remove("visible");
  }
  
  lastScrollY = scrollY;
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateStickyHeader);
    ticking = true;
  }
});

// Initial check
updateStickyHeader();


// ============================================
// IMAGE CAROUSEL FUNCTIONALITY
// Navigation buttons to scroll through images
// ============================================

const carousel = document.getElementById("carousel");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

// Calculate scroll amount based on card width + margin
const card = document.querySelector(".card");
const cardScrollAmount = card ? card.offsetWidth + 30 : 400; // 350px card + 30px margins

nextBtn.addEventListener("click", () => {
  carousel.scrollBy({ 
    left: cardScrollAmount, 
    behavior: "smooth" 
  });
});

prevBtn.addEventListener("click", () => {
  carousel.scrollBy({ 
    left: -cardScrollAmount, 
    behavior: "smooth" 
  });
});


// ============================================
// IMAGE ZOOM PREVIEW ON HOVER
// Shows zoomed preview when hovering over carousel images
// ============================================

document.querySelectorAll(".card").forEach(card => {
  const img = card.querySelector("img");
  const zoom = card.querySelector(".zoom");
  
  // Set background image for zoom preview
  if (img && zoom) {
    zoom.style.backgroundImage = `url(${img.src})`;
    zoom.style.backgroundPosition = "center center";
  }
  
  // Track mouse movement for zoom position
  card.addEventListener("mousemove", (e) => {
    if (!img || !zoom) return;
    
    const rect = img.getBoundingClientRect();
    
    // Check if mouse is within image bounds
    if (e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom) {
      
      // Calculate percentage position within the image
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      zoom.style.backgroundPosition = `${x}% ${y}%`;
      zoom.classList.add("active");
    }
  });
  
  // Hide zoom on mouse leave
  card.addEventListener("mouseleave", () => {
    if (zoom) {
      zoom.classList.remove("active");
    }
  });
});


// ============================================
// FAQ ACCORDION FUNCTIONALITY
// Toggle FAQ answers on click
// ============================================

document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    
    // Toggle current FAQ
    btn.setAttribute("aria-expanded", !isExpanded);
    answer.style.display = isExpanded ? "none" : "block";
    
    // Add animation class
    if (!isExpanded) {
      answer.style.animation = "fadeIn 0.3s ease";
    }
  });
});


// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

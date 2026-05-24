const links = document.querySelectorAll('.main-nav a'); 

window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 150;

  links.forEach(link => {
    const section = document.querySelector(link.getAttribute("href"));

    if (section) { 
        if (section.offsetTop <= fromTop && 
            section.offsetTop + section.offsetHeight > fromTop) {
          links.forEach(l => l.classList.remove("active"));
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
    }
  });
});


const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "Thank you! Message sent successfully.";
  status.style.color = "#1abc9c"; 
  
  setTimeout(() => {
    status.textContent = "";
  }, 5000);
});
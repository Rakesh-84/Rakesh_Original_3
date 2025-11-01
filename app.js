
(function () {

    const buttons = document.querySelectorAll('.btn')
    const storeImages = document.querySelectorAll('.store-item')

    buttons.forEach((button) => {
        button.addEventListener('click', (e) => {
            e.preventDefault()
            const filter = e.target.dataset.filter

            storeImages.forEach((item) => {
                if (filter === 'all') {
                    item.style.display = 'block'
                } else {
                    if (item.classList.contains(filter)) {
                        item.style.display = 'block'
                    } else {
                        item.style.display = 'none'
                    }
            }

            })

            
        })
    })
})();
// <!-- Initialize Swiper -->

  var swiper = new Swiper(".mySwiper", {
    spaceBetween: 100,
    centeredSlides: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
// --reveal -->
ScrollReveal().reveal('.sidenav, .main',{delay: 100,duration:2500, origin: 'top'});
ScrollReveal().reveal('.about-sec, .skill, .resume,',{ delay: 400, duration: 2500, origin: 'left', interval: 200 });
ScrollReveal().reveal('.', { delay: 400, duration: 3500, origin: 'right', });
// tooogle
// let hamburger = document.getElementById('#hamburg')
// let toogle = document.getElementById('#toggle-menu')

let btnst = false;  // Button state, moved outside of the checkBreakpoint function

function checkBreakpoint() {
  // Check if screen width is <= 575.98px
  if (window.innerWidth <= 575.98) {
    var btn = document.querySelector('.toggle');
    
    // Initialize side nav as hidden on load
    document.getElementById('sidenav').classList.remove('sidenavshow');

    // Toggle side nav visibility when button is clicked
    btn.onclick = function () {
      if (btnst == false) {
        // Add the 'toggle' class to the button span for visual change (if needed)
        document.querySelector('.toggle span').classList.add('toggle');
        
        // Show the sidenav by adding the 'sidenavshow' class
        document.getElementById('sidenav').classList.add('sidenavshow');
        
        // Set the button state to true (meaning the sidenav is shown)
        btnst = true;
      } else {
        // Remove the 'toggle' class from the button span
        document.querySelector('.toggle span').classList.remove('toggle');
        
        // Hide the sidenav by removing the 'sidenavshow' class
        document.getElementById('sidenav').classList.remove('sidenavshow');
        
        // Set the button state to false (meaning the sidenav is hidden)
        btnst = false;
      }
    };
  } else {
    // In case the screen is larger than 575.98px, ensure everything is reset
    var btn = document.querySelector('.toggle');
    btn.onclick = null;  // Disable the click event on larger screens
    document.querySelector('.toggle span').classList.remove('toggle');
    document.getElementById('sidenav').classList.remove('sidenavshow');
    btnst = false;
  }
}

// Check on load
checkBreakpoint();

// Re-check on window resize
window.addEventListener('resize', checkBreakpoint);
// function openNav() {
//   document.getElementById("sidenav").style.width = "250px";
//   document.getElementById("toggle").style.marginLeft = "250px";
// }

// function closeNav() {
//   document.getElementById("sidenav").style.width = "0";
//   document.getElementById("toggle").style.marginLeft= "0";
// }
gsap.from("#intro", { duration: 4, delay: 1, x: -100, opacity: 0, stagger: 1, scale: 0.1, ease: "back" });

gsap.from("#voyage", {
  duration: 1,
  delay: 5,
  x: 400,
  color: "yellow",
  fontSize:"40pt",
  ease: "back",
  scrollTrigger: {
    trigger: "#voyage",
    scroller: "body",
    markers: true,
    start: "top 60%",
   
   
    

  
  }
})


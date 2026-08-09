document.addEventListener("DOMContentLoaded", function () {

  const navLinks = document.querySelectorAll('.nav-link');
  const navbarCollapse = document.querySelector('.navbar-collapse');

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(n => n.classList.remove('active'));
      
      this.classList.add('active');
      
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  const filterBtns = document.querySelectorAll("#fleetFilters button");
  const carItems = document.querySelectorAll(".car-item");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", function() {
      filterBtns.forEach(b => b.classList.remove("active-filter"));
      this.classList.add("active-filter");

      const filterValue = this.getAttribute("data-filter");

      
      carItems.forEach(item => {
        if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
          item.style.display = "block"; 
        } else {
          item.style.display = "none";  
        }
      });
    });
  });

  
  const selectCarBtns = document.querySelectorAll(".select-car-btn");
  const modalCarName = document.getElementById("modalCarName");
  const modalRequestType = document.getElementById("modalRequestType");
  const modalTitle = document.getElementById("modalTitle");

  selectCarBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const carName = this.getAttribute("data-car");
      const actionType = this.getAttribute("data-type");

      
      if (modalCarName) modalCarName.value = carName;
      if (modalRequestType) modalRequestType.value = actionType;
      
      
      if (modalTitle) {
        modalTitle.innerText = actionType === "Buy Now" 
          ? `Purchase Inquiry - ${carName}` 
          : `Test Drive Booking - ${carName}`;
      }
    });
  });

  
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("✨ Request Submitted! Aura Motors Concierge will contact you shortly.");
      
      
      const modalElement = document.getElementById("bookingModal");
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) modalInstance.hide();
      
      bookingForm.reset();
    });
  }

  
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you! Your message has been submitted. We will get back to you soon.");
      contactForm.reset();
    });
  }

});
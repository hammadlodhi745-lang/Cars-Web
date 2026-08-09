document.addEventListener("DOMContentLoaded", function () {
  
  // 1. DYNAMIC MODAL DATA & TITLE UPDATER
  const selectCarBtns = document.querySelectorAll(".select-car-btn");
  const modalCarName = document.getElementById("modalCarName");
  const modalRequestType = document.getElementById("modalRequestType");
  const modalTitle = document.getElementById("modalTitle");

  selectCarBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const carName = this.getAttribute("data-car");
      const actionType = this.getAttribute("data-type");

      // Auto-fill car name and request type in the modal
      if (modalCarName) modalCarName.value = carName;
      if (modalRequestType) modalRequestType.value = actionType;
      
      // Dynamically update Modal Header Title
      if (modalTitle) {
        modalTitle.innerText = actionType === "Buy Now" 
          ? `Purchase Inquiry - ${carName}` 
          : `Test Drive Booking - ${carName}`;
      }
    });
  });

  // 2. FLEET CAR FILTERING SYSTEM
  const filterBtns = document.querySelectorAll("#fleetFilters button");
  const carItems = document.querySelectorAll(".car-item");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Toggle Active Class for Glowing Button Effect
        filterBtns.forEach((b) => b.classList.remove("active-filter"));
        this.classList.add("active-filter");

        const filterValue = this.getAttribute("data-filter");

        // Show/Hide Cars Based on Category
        carItems.forEach((item) => {
          if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  }

  // 3. BOOKING MODAL FORM SUBMISSION
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("✨ Request Submitted! Aura Motors Concierge will contact you shortly.");
      
      // Close Bootstrap Modal After Submission
      const modalElement = document.getElementById("bookingModal");
      const modalInstance = bootstrap.Modal.getInstance(modalElement);
      if (modalInstance) modalInstance.hide();
      
      bookingForm.reset();
    });
  }

  // 4. CONTACT FORM SUBMISSION
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("📧 Message Sent! We will get back to you soon.");
      contactForm.reset();
    });
  }

});
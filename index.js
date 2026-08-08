document.addEventListener("DOMContentLoaded", function () {
  
  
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
      alert("📧 Message Sent! We will get back to you soon.");
      contactForm.reset();
    });
  }
});
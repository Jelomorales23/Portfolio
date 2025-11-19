function showPopup() {
  const popup = document.getElementById('popup');
  popup.classList.remove('popup-hidden');
  popup.classList.add('popup-visible');

  // Hide popup after 3 seconds
  setTimeout(() => {
    popup.classList.remove('popup-visible');
    popup.classList.add('popup-hidden');
  }, 3000);
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    .then(function() {
      showPopup(); // show custom popup
      document.getElementById('contactForm').reset();
    }, function(error) {
      alert('Failed to send message. Please try again.');
      console.log('FAILED...', error);
    });
});
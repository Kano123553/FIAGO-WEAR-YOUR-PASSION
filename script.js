/* ============================================
   FIAGO CLOTHING — script.js
   ============================================ */

/**
 * Handles the contact form submission.
 * Builds a pre-filled WhatsApp message from the form fields
 * and opens it in a new tab, then resets the form.
 */
function handleSubmit(e) {
  e.preventDefault();

  var name = document.getElementById('f-name').value;
  var item = document.getElementById('f-item').value;
  var msg  = document.getElementById('f-msg').value;

  var text = 'Hi Fiago! My name is ' + name +
             '. I\'m interested in: ' + (item || 'your products') + '.' +
             (msg ? ' Details: ' + msg : '') +
             ' Wear Your Passion! 🐌';

  window.open('https://wa.me/27817660010?text=' + encodeURIComponent(text), '_blank');

  // Visual feedback on the button
  var btn = document.getElementById('submit-btn');
  btn.textContent      = 'Sent! Opening WhatsApp… ✓';
  btn.style.background = '#1a5c3a';
  btn.style.borderColor = '#1a5c3a';

  // Reset after 3 seconds
  setTimeout(function () {
    btn.textContent       = 'Send via WhatsApp';
    btn.style.background  = '';
    btn.style.borderColor = '';
    e.target.reset();
  }, 3000);
}
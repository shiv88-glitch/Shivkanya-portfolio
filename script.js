document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const statusMsg = document.getElementById("form-status");

  if (name) {
    statusMsg.textContent = `Thank you, ${name}! Your message has been received.`;
    this.reset();
  }
});

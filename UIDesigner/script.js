(function() {
  emailjs.init("h-HRrhv-hDtPfIxO-");
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("service_j7smipm", "template_q0dv58w", this)
    .then((response) => {
      console.log("SUCCESS!", response);
      document.getElementById("status").innerText = "Message sent successfully!";
    })
    .catch((error) => {
      console.error("FAILED...", error);
      document.getElementById("status").innerText = "Error: " + error.text;
    });

  this.reset();
});
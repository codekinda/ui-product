(function() {
  emailjs.init("h-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx-");
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("service_xxxxxxxx", "template_xxxxxxxxx", this)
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
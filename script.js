// animate skills progress bars
const progressBars = document.querySelectorAll(".progress");

window.addEventListener("scroll", () => {
  progressBars.forEach(bar => {
    const value = bar.getAttribute("data-progress");
    bar.style.width = value + "%";
  });
});


emailjs.init("KeH0K-7l5MlEUAyMb"); 

const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const params = {
    from_name: document.getElementById("name").value,
    from_email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  emailjs
    .send("service_5igyhgo", "template_l389r7z", params)
    .then(() => {
      statusMsg.style.color = "lightgreen";
      statusMsg.innerHTML = "✅ Message Sent Successfully!";
      form.reset();
    })
    .catch(() => {
      statusMsg.style.color = "red";
      statusMsg.innerHTML = "❌ Failed to send. Try again!";
    });
});


// ✅ Mobile Navbar Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// Read More Button Functionality
const readMoreBtn = document.getElementById("readMoreBtn");
const moreText = document.getElementById("moreText");

readMoreBtn.addEventListener("click", () => {
  if (moreText.style.display === "none") {
    moreText.style.display = "inline";
    readMoreBtn.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    readMoreBtn.textContent = "Read More";
  }
});

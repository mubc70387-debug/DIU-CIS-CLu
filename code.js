
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}


document.querySelectorAll('.form-panel form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('input').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });

    if (valid) {
      
      alert(' Congratulations! You are now registered as a member (frontend only).');
      form.reset();
    } else {
      alert('⚠️ Please fill out all required fields.');
    }
  });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });
    if (valid) {
      alert(' Your message has been sent (frontend only).');
      contactForm.reset();
    } else {
      alert('⚠️ Please fill out all required fields.');
    }
  });
}


const galleryItems = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('#lightbox .close');

if (galleryItems.length && lightbox && lightboxImg) {
  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      lightbox.classList.add('open');
      lightboxImg.src = img.src;
    });
  });
}
if (closeBtn) {
  closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
}
if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
    }
  });
}




const loginForm = document.querySelector('.login-form');

if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let email = loginForm.querySelector('input[type="email"]');
    let password = loginForm.querySelector('input[type="password"]');

    let valid = true;


    if (!email.value.trim()) {
      email.classList.add('error');
      valid = false;
    } else {
      email.classList.remove('error');
    }

    if (!password.value.trim()) {
      password.classList.add('error');
      valid = false;
    } else {
      password.classList.remove('error');
    }

 
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    if (!valid) {
      alert("⚠️ Please fill out all fields.");
      return;
    }


    alert("Login Successful (frontend only)!");
    loginForm.reset();

   
    setTimeout(() => {
      window.location.href = "main.html";
    }, 1000);
  });
}









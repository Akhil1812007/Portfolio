<template>
    <section class="contact-section">
      <h2 class="title">Get in Touch</h2>
      <p class="subtitle">Feel free to reach out through the form or connect with me on social platforms.</p>
  
      <!-- Contact Info -->
      <div class="contact-info">
        <p>📧 Email: <a href="mailto:akhil@example.com">akhil@example.com</a></p>
        <p>📞 Phone: <a href="tel:+919876543210">+91 98765 43210</a></p>
      </div>
  
      <!-- Contact Form -->
      <form class="contact-form" @submit.prevent="submitForm">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4" required></textarea>
        <button type="submit">Send Message</button>
      </form>
  
      <!-- Social Links -->
      <div class="social-links">
        <a href="https://linkedin.com/in/yourprofile" target="_blank">LinkedIn</a>
        <a href="https://github.com/yourprofile" target="_blank">GitHub</a>
        <a href="https://twitter.com/yourprofile" target="_blank">Twitter</a>
      </div>
    </section>
  </template>
  
  <script setup>
  function submitForm() {
    alert("Thanks for reaching out! I'll get back to you soon 🚀");
  }
  </script>
  
  <style scoped>
  .contact-section {
    padding: 2rem;
    border-radius: 0.75rem;
    text-align: center;
  }
  
  .title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  
  .subtitle {
    font-size: 1rem;
    margin-bottom: 1.5rem;
    color: #555;
  }
  
  .contact-info {
    margin-bottom: 1.5rem;
    font-size: 1rem;
  }
  
  .contact-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 400px;
    margin: 0 auto 2rem auto;
  }
  
  .contact-form input,
  .contact-form textarea {
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 0.5rem;
    font-size: 1rem;
  }
  
  .contact-form button {
    background: #2563eb;
    color: white;
    padding: 0.75rem;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background 0.3s;
  }
  
  .contact-form button:hover {
    background: #1d4ed8;
  }
  
  .social-links {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
  }
  
  .social-links a {
    text-decoration: none;
    color: #2563eb;
    font-weight: 600;
    transition: color 0.3s;
  }
  
  .social-links a:hover {
    color: #1d4ed8;
  }
  </style>
  
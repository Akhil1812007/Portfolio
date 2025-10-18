<template>
  
    <div class="container-fluid">
      
  
      <section id="about-section">
        <About />
      </section>
  
      <section id="skills-section">
        <Skill />
      </section>
  
      <section id="contact-section">
        <Contact />
      </section>
    </div>
  
    <section id="home">
      <!-- Home content -->
    </section>
  </template>
<script setup>
import Skill  from "./Skill.vue";
import Contact from "./Contact.vue";
import About from "./About.vue";
import Navbar from "./Navbar.vue";
</script>

<style scoped>
/* Add styles for the Home section if needed */
</style>
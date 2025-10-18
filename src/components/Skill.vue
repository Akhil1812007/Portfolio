<template>
    <section class="skills-section">
      <h2 class="title">My Skills</h2>
      <div class="carousel">
        <div class="carousel-track">
          <!-- Duplicate set for infinite scrolling effect -->
          <img v-for="(logo, index) in logos.concat(logos)" 
               :key="index" 
               :src="logo.src" 
               :alt="logo.alt" 
               class="logo" />
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  const logos = [
    { src: '../public/assets/dotnet.png', alt: '.NET Core' },
    { src: '../public/assets/java.png', alt: 'Java' },
    { src: '../public/assets/springboot.png', alt: 'Spring Boot' },
    { src: '../public/assets/react.png', alt: 'React' },
    { src: '../public/assets/javascript.png', alt: 'JavaScript' },
    { src: '../public/assets/sql.png', alt: 'SQL' },
    { src: '../public/assets/azure.png', alt: 'Azure' },
  ];
  </script>
  
  <style scoped>
  .skills-section {
    text-align: center;
    padding: 2rem 1rem;
    border-radius: 0.75rem;
  }
  
  .title {
    font-size: 1.75rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
  }
  
  .carousel {
    overflow: hidden;
    position: relative;
    width: 100%;
  }
  
  .carousel-track {
    display: flex;
    animation: scroll 20s linear infinite;
  }
  
  .logo {
    height: 50px;
    width: auto;
    margin: 0 2rem;
  }
  .logo:hover{
    transform: scale(1.5);
    border-radius: 50%;
  }
 
  
  /* Animation for infinite scroll */
  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  @media (max-width: 768px) {
    .logo {
      height: 40px;
      margin: 0 1rem;
    }
  }
  </style>
  
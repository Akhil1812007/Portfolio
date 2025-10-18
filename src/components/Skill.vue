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
    { src: '/assets/logos/dotnet.png', alt: '.NET Core' },
    { src: '/assets/logos/java.png', alt: 'Java' },
    { src: '/assets/logos/springboot.png', alt: 'Spring Boot' },
    { src: '/assets/logos/react.png', alt: 'React' },
    { src: '/assets/logos/javascript.png', alt: 'JavaScript' },
    { src: '/assets/logos/sql.png', alt: 'SQL' },
    { src: '/assets/logos/azure.png', alt: 'Azure' },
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
    height: 60px;
    width: auto;
    margin: 0 1.5rem;
    object-fit: contain;
    filter: grayscale(100%);
    transition: filter 0.3s ease;
  }
  
  .logo:hover {
    filter: grayscale(0%);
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
  
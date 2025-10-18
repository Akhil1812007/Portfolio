<template>
    <div class="container-fluid " id="navbar">
        <div class="row align-items-center">
            <div class="col-6">
                <router-link to="/">
                    <img src="https://avatars.githubusercontent.com/u/109364049?s=400&u=e2a1fa010092dbe150abdfc2f1f3efd572704487&v=4" alt="Akhil" class="navbar-logo">
                </router-link>
            </div>

            <div class="col-6 d-flex justify-content-around">
                <button class="nav-link btn btn-link" @click="scrollToSection('about-section')">About</button>
                <button class="nav-link btn btn-link" @click="scrollToSection('skills-section')">Skills</button>
                <button class="nav-link btn btn-link" @click="scrollToSection('contact-section')">Contact</button>
      
            </div>

        </div>
    </div>
</template>

<script setup>
const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};
</script>

<style scoped>

.navbar-logo {
    height: 50px;
    transition: transform 0.3s ease;
    border-radius: 50%;
    padding: 2px;
    margin: 5px;

}

.navbar-logo:hover {
    transform: scale(1.5);
    border-radius: 50%;
}

.nav-link {
    color: white;
    font-size: 1.2rem;
    text-decoration: none;
    padding: 5px 15px;
    border-radius: 5px;
    transition: background-color 0.3s ease, color 0.3s ease;
}

.nav-link:hover {
   
    color: #971677;
}
</style>

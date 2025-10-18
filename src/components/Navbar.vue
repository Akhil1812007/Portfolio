<template>
    <div class="container-fluid " id="navbar">
        <div class="row align-items-center">
            <div class="col-6">
                <router-link to="/">
                    <img src="https://avatars.githubusercontent.com/u/109364049?s=400&u=e2a1fa010092dbe150abdfc2f1f3efd572704487&v=4" alt="Akhil" class="navbar-logo">
                </router-link>
            </div>

            <div class="col-6 d-flex justify-content-around">
                <router-link to="/" class="nav-link">Home</router-link>
                <router-link to="/about" class="nav-link">About</router-link>
                <router-link to="/skills" class="nav-link">Skills</router-link>
                <router-link to="/contact" class="nav-link">Contact</router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
</script>

<style scoped>

.navbar-logo {
    height: 50px;
    transition: transform 0.3s ease;
    border-radius: 50%;

}

.navbar-logo:hover {
    transform: scale(1.1);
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

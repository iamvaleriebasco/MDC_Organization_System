<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- Brand -->
      <router-link class="navbar-brand" to="/">
        MDC ORGANIZATION MANAGEMENT
      </router-link>

      <!-- Links -->
      <!--1. Loop over arrays-->
      <div class="navbar-links">
        <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="nav-link"
          active-class="active-link"
        >
          {{ item.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  menuItems: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
/* --- Navbar Container --- */
.navbar {
  background-color: #8CA9FF;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  box-shadow:#295F98 0px 0px 10px 0px;
  padding: 15px 0;
}

/* --- Inner Flex Layout --- */
.navbar-container {
  max-width: 100%;
  margin: 0 0 0 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
}

/* --- Brand --- */
.navbar-brand {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  text-decoration: none;
}
.navbar-brand:focus,
.navbar-brand:active,
.navbar-brand:visited {
  color: white;
  text-decoration: none;
  outline: none;
}

/* --- Links --- */
.navbar-links {
  display: flex;
  gap: 25px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-weight: 500;
  padding: 8px 15px;
  border-radius: 5px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* --- Hover & Active --- */
.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}

.active-link {
  background-color: #007bff;
  color: #ffffff;
  font-weight: 600;
}

/* --- Offset content below fixed navbar --- */
:global(body) {
  padding-top: 70px;
  overflow-x: hidden  ;
}
</style>
    
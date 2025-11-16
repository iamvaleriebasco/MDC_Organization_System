<template>
  <div class="landing-fullscreen">
    <main class="landing-main">
      <img src="/src/assets/logomdc.png" alt="MDC Logo" class="mdc-logo" />
      <h1>Welcome to MDC Organization Management System</h1>
      <p>Find organization and manage its members!</p>
      <div class="buttons-group">
        <router-link to="/organizations" class="btn btn-primary">
          View Organizations
        </router-link>
        <router-link to="/admin" class="btn btn-secondary">
          Admin Panel
        </router-link>
        <router-link to="/announcements" class="btn btn-secondary">
          Announcements
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
// No changes needed here
</script>

<style>


.landing-fullscreen {
  /* This is fine for making the content occupy the whole screen area
     and centering its children */
  width: 100vw; /* Full viewport width */
  height: 100vh; /* Full viewport height */
  display: flex;
  align-items: center; /* Vertically centers the main content */
  justify-content: center; /* Horizontally centers the main content */
  background-color: #f8f9fa;
}

.landing-main {
  text-align: center;
  padding: 2rem;
  font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
}

/* --- Logo Styling Added --- */
.mdc-logo {
  width: 150px; /* Adjust size as needed */
  height: auto;
  margin-bottom: 2rem; /* Add space between the logo and the H1 */
  display: block; /* Ensures proper margin and centering */
  margin-left: auto;
  margin-right: auto;
}
/* -------------------------- */

.landing-main h1 {
  white-space: normal;
  word-break: normal;
  line-height: 1.3em;
  font-size: 2.5rem;
}

.landing-main p {
  margin-top: 1rem;
  font-size: 1.2rem;
  line-height: 1.5em;
  max-width: 600px; /* Good for readability */
  margin-left: auto;
  margin-right: auto;
}

.buttons-group {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.buttons-group .btn {
  min-width: 160px;
  background-color: blue;
  height: 50px;
  font-size: 1.1rem;
}
</style>
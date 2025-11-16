<template>
  <footer class="bg-dark text-white text-center">
    © 2025 MDC Organization Management System
  </footer>
</template>

<style>



/* Ensure footer uses full viewport width */
footer {
  width: 100vw;            /* full viewport width */
       /* restrict max-width */
  box-sizing: border-box;  /* include padding/border in width */
  background-color: #111;
  color: white;
  text-align: center;
  padding: 10px 0;
  overflow-x: hidden;      /* avoid overflow */
}

/* Remove default body margin to prevent horizontal scroll */
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  box-sizing: border-box;
}

/* If your app root container has similar issues, ensure: */
#app {
  width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}
</style>
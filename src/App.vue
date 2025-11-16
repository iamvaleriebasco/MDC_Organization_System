<!-- App.vue -->
<template>
  <div id="app">
    <Navbar :menu-items="menuItems" />
    <main class="main-content">
      <router-view />
    </main>
    <Footer :footer-text="footerText" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Footer from './components/Footer.vue'
import Navbar from './components/Navbar.vue'

const menuItems = ref([
  { name: 'Home', path: '/' },
  { name: 'Organizations', path: '/organizations' },
  { name: 'Admin', path: '/admin' },
  { name: 'Announcements', path: '/announcements' }
])

const footerText = ref('© 2025 MDC Organization Management System')
</script>

<style>
#app {
  max-width: 100vw;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  background-color: #8FABD4;
}
.main-content {
  flex: 1;
  max-width: 100%;
  box-sizing: border-box;
  background-color: #9BB4C0;
}
</style>
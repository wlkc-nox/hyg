<script setup>
import { assetPath, company } from './content.js'

defineProps({
  currentPage: { type: String, required: true },
})
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <a class="brand" href="./">
      <img :src="assetPath('logo.png')" alt="" width="38" height="38">
      <span>{{ company.brand }}</span>
    </a>
    <nav class="site-nav" aria-label="Main navigation">
      <a href="./" :aria-current="currentPage === 'home' ? 'page' : null">Home</a>
      <a href="./portfolio.html" :aria-current="currentPage === 'about' ? 'page' : null">
        About Us
      </a>
    </nav>
  </header>
  <main id="main-content" class="site-main" tabindex="-1">
    <slot />
  </main>
  <footer class="site-footer">
    <p>&copy; {{ company.name }} All rights reserved.</p>
  </footer>
</template>

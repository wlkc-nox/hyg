<script setup>
import ContactDetails from './ContactDetails.vue'
import SiteLayout from './SiteLayout.vue'
import { assetPath, company, games } from './content.js'
</script>

<template>
  <SiteLayout current-page="home">
    <section class="business home-section" aria-labelledby="business-heading">
      <div class="container">
        <header class="section-heading">
          <img
            class="business-art"
            :src="assetPath('assets/image/features.svg')"
            alt=""
            width="144"
            height="144"
          >
          <h1 id="business-heading">{{ company.brand }}</h1>
          <p>Game publishing and distribution in Singapore</p>
        </header>
        <div class="business-list">
          <div>
            <h2>Game Publishing</h2>
            <p>Publishing of games software and applications.</p>
          </div>
          <div>
            <h2>Games &amp; Console Wholesale</h2>
            <p>Wholesale of computer games, electronic games and video game consoles.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="games home-section" aria-labelledby="games-heading">
      <div class="container">
        <header class="section-heading">
          <h2 id="games-heading">Our Games</h2>
          <p>Explore our WeChat Mini Games</p>
        </header>
        <ul class="game-list">
          <li v-for="game in games" :key="game.icon" class="game">
            <img
              :src="assetPath('assets/image/games/' + game.icon)"
              alt=""
              width="48"
              height="48"
              loading="lazy"
            >
            <h3>{{ game.title }}</h3>
          </li>
        </ul>
      </div>
    </section>

    <section class="contact home-section" aria-labelledby="contact-heading">
      <div class="container contact-layout">
        <div>
          <h2 id="contact-heading">Contact &amp; Partnerships</h2>
          <p>Get in touch about game publishing, distribution and partnerships.</p>
          <ContactDetails />
        </div>
        <img
          class="contact-art"
          :src="assetPath('assets/image/layout.svg')"
          alt=""
          width="200"
          height="200"
          loading="lazy"
        >
      </div>
    </section>
  </SiteLayout>
</template>

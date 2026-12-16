<script setup>
import ContactDetails from './ContactDetails.vue'
import SiteLayout from './SiteLayout.vue'
import { company } from './content.js'
</script>

<template>
  <SiteLayout current-page="about">
    <div class="company-page container">
      <header class="section-heading">
        <h1>About Us</h1>
      </header>

      <section aria-labelledby="registration-heading">
        <h2 id="registration-heading">Company Registration</h2>
        <dl class="registration-details">
          <div>
            <dt>Registered name</dt>
            <dd>{{ company.name }}</dd>
          </div>
          <div>
            <dt>Registration date</dt>
            <dd><time :datetime="company.registrationDateISO">{{ company.registrationDate }}</time></dd>
          </div>
          <div>
            <dt>Legal entity type</dt>
            <dd>{{ company.legalEntityType }}</dd>
          </div>
          <div>
            <dt>Primary business activity</dt>
            <dd>{{ company.primaryBusinessActivity }} (Publishing of games software and applications)</dd>
          </div>
          <div>
            <dt>Secondary business activity</dt>
            <dd>{{ company.secondaryBusinessActivity }}</dd>
          </div>
          <div>
            <dt>Entity status</dt>
            <dd>{{ company.status }}</dd>
          </div>
          <div>
            <dt>Issuance agency</dt>
            <dd>{{ company.agency }}</dd>
          </div>
        </dl>
      </section>

      <section class="company-contact" aria-labelledby="about-contact-heading">
        <h2 id="about-contact-heading">Contact</h2>
        <ContactDetails />
      </section>
    </div>
  </SiteLayout>
</template>

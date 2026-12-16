<script setup>
import { ref } from 'vue'
import { assetPath, company } from './content.js'

const email = ref('')
const expanded = ref(false)
const pending = ref(false)
const error = ref('')

async function toggleEmail() {
  if (pending.value) return

  if (email.value) {
    expanded.value = !expanded.value
    return
  }

  pending.value = true
  error.value = ''

  try {
    const { getEmailAddress } = await import('./contact-email.js')
    email.value = getEmailAddress()
    expanded.value = true
  } catch {
    error.value = 'The email could not be loaded. Please try again.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <dl class="contact-details">
    <div class="contact-row">
      <dt>
        <img :src="assetPath('assets/icon/address.svg')" alt="" width="22" height="22">
        <span>Registered address</span>
      </dt>
      <dd><address>{{ company.address }}</address></dd>
    </div>
    <div class="contact-row">
      <dt>
        <img :src="assetPath('assets/icon/email.svg')" alt="" width="22" height="22">
        <span>Email</span>
      </dt>
      <dd class="email-details">
        <button
          class="email-button"
          type="button"
          aria-controls="contact-email"
          :aria-expanded="expanded"
          :aria-busy="pending"
          @click="toggleEmail"
        >
          {{ expanded ? 'Hide email address' : 'Show email address' }}
        </button>
        <div id="contact-email" :hidden="!expanded">
          <a v-if="expanded" :href="'mailto:' + email">{{ email }}</a>
        </div>
        <p v-if="error" role="alert">{{ error }}</p>
      </dd>
    </div>
  </dl>
</template>

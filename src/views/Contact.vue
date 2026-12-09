<script setup>
import { reactive, ref } from 'vue'
const form = reactive({ name: '', contact: '', msg: '' })
const sent = ref(false)
const send = () => {
  // Replace with a real API call, e.g. fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
  sent.value = true
}
</script>

<template>
  <section>
    <h1>Say hello</h1>
    <p class="muted">Wholesale for cafés, gifts, or a question about brewing. We reply within a day.</p>
    <div v-if="sent" class="ok">Thanks, {{ form.name }}. Message sent.</div>
    <form v-else @submit.prevent="send">
      <label for="n">Name</label>
      <input id="n" v-model.trim="form.name" required />
      <label for="e">Email or Telegram</label>
      <input id="e" v-model.trim="form.contact" required />
      <label for="m">Message</label>
      <textarea id="m" rows="5" v-model.trim="form.msg" required></textarea>
      <p><button class="btn" type="submit">Send message</button></p>
    </form>
  </section>
</template>

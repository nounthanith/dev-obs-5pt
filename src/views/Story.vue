<script setup>
import { story } from '../data'
</script>

<template>
  <section>
    <h1>From hillside to cup</h1>
    <p class="muted">Four steps, in this order, every week.</p>
    <ol class="steps">
      <li v-for="s in story" :key="s.t">
        <h3>{{ s.t }}</h3>
        <span class="muted">{{ s.d }}</span>
      </li>
    </ol>
    <RouterLink class="btn" to="/menu">Taste the result</RouterLink>
  </section>
</template>

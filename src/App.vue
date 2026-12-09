<script setup>
import { useCart } from './cart'
const { count } = useCart()
const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/order', label: 'Order' },
  { to: '/story', label: 'Story' },
  { to: '/contact', label: 'Contact' },
]
</script>

<template>
  <header>
    <nav aria-label="Main">
      <RouterLink class="logo" to="/">Kampot Roast</RouterLink>
      <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="l">
        {{ l.label }}<template v-if="l.to === '/order' && count"> ({{ count }})</template>
      </RouterLink>
    </nav>
  </header>
  <main><RouterView /></main>
  <footer>Kampot Roast · Roasted in small batches in Cambodia</footer>
</template>

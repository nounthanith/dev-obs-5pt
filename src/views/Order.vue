<script setup>
import { useCart } from '../cart'
const { state, total, change, place } = useCart()
</script>

<template>
  <section>
    <h1>Your order</h1>
    <div v-if="state.placed" class="ok">
      Order placed. Total ${{ state.placedTotal.toFixed(2) }}. We will message you on Telegram to confirm delivery.
    </div>
    <div v-else-if="!state.lines.length">
      <p class="muted">Your cart is empty. Add something from the menu.</p>
      <RouterLink class="btn" to="/menu">Browse menu</RouterLink>
    </div>
    <div v-else class="cart">
      <div v-for="l in state.lines" :key="l.id" class="line">
        <span class="n">{{ l.name }}<br /><small class="muted">${{ l.price.toFixed(2) }} each</small></span>
        <span class="qty">
          <button @click="change(l, -1)" aria-label="Remove one">−</button>
          {{ l.qty }}
          <button @click="change(l, 1)" aria-label="Add one">+</button>
        </span>
        <b>${{ (l.price * l.qty).toFixed(2) }}</b>
      </div>
      <div class="total"><span>Total</span><span>${{ total.toFixed(2) }}</span></div>
      <button class="btn" @click="place">Place order</button>
    </div>
  </section>
</template>

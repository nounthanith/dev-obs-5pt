<script setup>
import { ref, computed } from 'vue'
import { items, categories } from '../data'
import { useCart } from '../cart'

const { add } = useCart()
const cat = ref('All')
const shown = computed(() => (cat.value === 'All' ? items : items.filter((i) => i.cat === cat.value)))
</script>

<template>
  <section>
    <h1>Menu</h1>
    <p class="muted">Pick a category. Every bag and drink is made to order.</p>
    <div class="tabs">
      <button v-for="c in categories" :key="c" :class="{ on: cat === c }" @click="cat = c">{{ c }}</button>
    </div>
    <div class="grid">
      <article v-for="i in shown" :key="i.id" class="item">
        <h3>{{ i.name }}</h3>
        <span class="muted">{{ i.note }}</span>
        <div class="row">
          <span class="price">${{ i.price.toFixed(2) }}</span>
          <button class="btn" @click="add(i)">Add</button>
        </div>
      </article>
    </div>
  </section>
</template>

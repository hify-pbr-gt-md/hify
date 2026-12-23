<script setup>
import SidebarCard from '@components/SidebarCard.vue'

</script>

<template>
  <div class="h-screen w-screen flex">
    <aside class="bg-secondary min-w-50 flex flex-col gap-2 h-full p-2">
      <SidebarCard :icon="'/src/assets/logo.svg'">Helo szia</SidebarCard>
    </aside>
    <main class="w-full bg-primary">
      <slot></slot>
    </main>
  </div>
</template>

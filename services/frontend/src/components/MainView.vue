<script setup>
import SidebarCard from '@components/SidebarCard.vue'

</script>

<template>
  <div class="h-screen w-screen flex">
    <aside class="bg-secondary min-w-50 flex flex-col gap-2 h-full p-2 items-start *:w-full">
      <img src="@assets/hify.svg" alt="Hify logo" class="h-8 justify w-fit! select-none">
      <slot name="sidebar"></slot>
    </aside>
    <main class="w-full bg-primary p-8 gap-8 h-fit min-h-screen text-primary">
      <slot></slot>
    </main>
  </div>
</template>

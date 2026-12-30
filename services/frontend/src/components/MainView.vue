<script setup>
import SidebarCard from '@components/SidebarCard.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

</script>

<template>
  <div class="h-screen w-screen flex">
    <aside class="bg-secondary min-w-50 flex flex-col gap-2 h-full p-2">
      <SidebarCard :icon="'/src/assets/logo.svg'">{{ t('home') }}</SidebarCard>
    </aside>
    <main class="w-full bg-primary">
      <slot></slot>
    </main>
  </div>
</template>

<i18n>
{
  en: {
    home: 'Home',
    likedSongs: 'Liked Songs'
  },
  hu: {
    home: 'Főoldal',
    likedSongs: 'Kedvelt zenék'
  }
}
</i18n>
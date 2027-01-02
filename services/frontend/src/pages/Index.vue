<script setup>
import MainView from '@components/MainView.vue'
import SidebarCard from '@components/SidebarCard.vue';
import { useI18n } from 'vue-i18n'
import MusicPlayer from '@components/MusicPlayer.vue';
const { t } = useI18n()

</script>

<template>
    <MainView>
        <template #sidebar>
            <SidebarCard icon="/src/assets/logo.svg" :to="{ name: 'index' }">{{ t('home') }}</SidebarCard>
        </template>

        <p>Slot showcase</p>
        <p>A second item</p>
        
    </MainView>
    <MusicPlayer></MusicPlayer>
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
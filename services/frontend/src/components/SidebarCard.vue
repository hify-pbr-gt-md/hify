<script setup>
import { defineProps } from 'vue';
import { RouterLink, RouterView } from 'vue-router';

defineProps({
    icon: {
        type: String,
        required: true
    },
    to: {
        type: Object,
        required: false
    }
})

</script>

<template>
    <RouterLink class="hover:bg-accent flex h-12 items-center gap-2 cursor-pointer">
        <div class="aspect-square h-full w-auto bg-accent p-2">
            <img :src="icon" alt="Icon" class="w-full h-full">
        </div>
        <h2 class="font-black text-lg"><slot></slot></h2>
    </RouterLink>
</template>
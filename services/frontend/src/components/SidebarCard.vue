<script setup>
import {defineProps} from 'vue';
import { RouterLink } from 'vue-router';

const { icon, to } = defineProps({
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
    <div class="hover:bg-accent flex h-12 items-center gap-2 cursor-pointer">
        <div class="aspect-square h-full w-auto bg-accent p-2">
            <img :src="icon" alt="Icon" class="w-full h-full">
        </div>
        <RouterLink :to="to">
            <h2 class="font-black text-lg"><slot></slot></h2>
        </RouterLink>
    </div>
</template>
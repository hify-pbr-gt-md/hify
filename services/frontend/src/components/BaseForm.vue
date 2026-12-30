<script setup>
import { defineProps } from 'vue';
    const {title} = defineProps({
        title:{
            type: String,
            required: true,
        }
    })
</script>

<template>
    <div class="m-20 p-5 rounded-xl bg-secondary">
        <h1 class="font-bold m-auto text-center text-primary text-2xl" >{{ title }}</h1>
        <form action="submit" class="flex flex-col">
            <slot class="bg-accent"></slot>
        </form>
    </div>
</template>


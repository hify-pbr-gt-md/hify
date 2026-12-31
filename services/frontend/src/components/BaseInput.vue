<script setup>
defineOptions({
    inheritAttrs: false
})
</script>
<template>
    <div class="
        box-border
        flex flex-row items-center
        p-2
        w-full h-11
        bg-accent
        border border-black/50
        shadow-md/100 shadow-primary
        rounded-xl">
        <input 
        class="w-full outline-none text-primary font-sans" 
        v-bind="$attrs"
        />
    </div>
</template>
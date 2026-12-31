<script setup>
</script>
<template>
<div class="pointer-events-none absolute bottom-0 left-1/2 w-[80vw] select-none animate-slide-up-cd" aria-hidden="true">
    <img src="@assets/cd.webp" alt="" class="opacity-80 sepia-25 saturate-150 aspect-square w-full rounded-full object-cover animate-spin-cd">
</div>
</template>
<style scoped>
.animate-slide-up-cd{
    animation: insert 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.animate-spin-cd {
    animation: spinCd 14s linear infinite;
    transform-origin: center center;
    will-change: transform;
}

@keyframes insert {
    from {
        transform: translate(-50%, 100%);
    }
    to {
        transform: translate(-50%, 50%);
    }
}
@keyframes spinCd {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}
</style>
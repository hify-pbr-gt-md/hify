<script setup>
import { ref } from 'vue';

const {track} = defineProps({
    track:{
        type: Object,
        required:false,
    }
})
const num = ref(0)

</script>

<template>
    
    <div class="absolute bottom-1 w-full flex place-content-center">
        
        <div class="main w-[30%]  bg-amber-400 z-2 rounded-2xl flex flex-col flex-initial overflow-hidden">
            <!--Progress-->
            <div class="bg-amber-500 h-full float-left progress place-content-center" :style="{ width: `${num}%`}" >
                <input type="range" name="" id="" class="absolute m-2 bg-amber-600 w-[29%] top-0 "  min="0" max="100" v-model.number="num">
            </div>
            <!--Data-->
            <div class="absolute w-[30%] z-3 h-[8vh] bottom-0 flex flex-row">
                <img src="@assets/test.png" alt="" class="h-[80%] m-auto rounded-xl float-left mx-2">
                <div class=" m-auto flex-auto text-xl flex flex-col">
                    <RouterLink class="font-bold">Artist</RouterLink>
                    <RouterLink>album</RouterLink>
                    
                </div>
                <div class="flex flex-row mx-2">
                    <button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#fffff"><path d="M11,36V12h3V36H11Zm26,0L19.7,24L37,12V36ZM34,24Zm0,6.25V17.75L24.95,24L34,30.25Z"/></svg></button>
                    <button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#fffff"><path d="M16,37.85v-28l22,14l-22,14Zm3-14Zm0,8.55l13.45-8.55L19,15.3V32.4Z"/></svg></button>
                    <button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" height="48px" width="48px" fill="#fffff"><path d="M34,36V12h3V36H34ZM11,36V12L28.3,24L11,36Zm3-12Zm0,6.25L23.05,24L14,17.75v12.5Z"/></svg></button>
                </div>
            </div>

            
            
        </div>
    </div>
    
</template>

<style scoped>
.main{
    height: 8vh;
    animation: shrink 0.1s ease-in 1 forwards;
}
.main:hover{
    animation: grow 0.1s ease-in 1 forwards;
    
}
.main:hover input{
    display: block;
}
.main input{
    display: none;
}
@keyframes grow {
    
    from{
        height: 8vh;
    }
    to{
        height: 12vh;
    }
}
@keyframes shrink {
    
    from{
        height: 12vh;
    }
    to{
        height: 8vh;
    }
}
</style>
<script setup>
import MainView from '@components/MainView.vue';
import BaseForm from '@components/BaseForm.vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n'
import BaseInput from '@components/BaseInput.vue';
import CdBackground from '@components/CdBackground.vue';
const { t } = useI18n()


</script>

<template>
    <div id="mainDiv" class="relative overlflow-hidden w-full bg-primary p-8 gap-8 h-fit min-h-screen text-primary flex truncate">
        <CdBackground></CdBackground>
        <BaseForm :title="t('login')" class="sm:w-lg md:w-xl lg:w-xl xl:w-3xl block m-auto z-1">
            <div class="flex flex-col">
                <label for="email" class="m-1">{{ t('email') }}</label>
                <BaseInput type="email" :placeholder="t('email')"></BaseInput>
            </div>
            <div class="flex flex-col">
                <label for="email" class="m-1">{{ t('password') }}</label>
                <BaseInput type="email" :placeholder="t('password')"></BaseInput>
            </div>
            <RouterLink class="text-center font-medium">{{ t('forgot') }}</RouterLink>
            <div class="flex flex-col gap-2">
                <button class="bg-button-special p-2 rounded-xl font-bold text-xl">{{ t('next') }}</button>
                <RouterLink id="registration" class="border-2 p-2 rounded-xl font-bold text-xl text-center">{{ t('registration') }}</RouterLink>
            </div>
        </BaseForm>
    </div>
</template>

<style scoped>
#mainDiv{
    background-color: #FFF4DE;
}
#registration{
    border-color: #A98853;
    color: #A98853;
}


</style>

<i18n>
{
  en: {
    login: 'Log in',
    email: 'Email address',
    password: 'Password',
    forgot: 'Forgot password?',
    registration: "I don't have an account yet",
    next: 'Log in'
  },
  hu: {
    login: 'Bejelentkezés',
    email: 'Email cím',
    password: 'Jelszó',
    forgot: 'Elfelejtetted a jelszavad?',
    registration: "Még nincs fiókom",
    next: 'Tovább'
  }
}
</i18n>
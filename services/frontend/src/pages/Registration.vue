<script setup>
import MainView from '@components/MainView.vue';
import BaseForm from '@components/BaseForm.vue';
import { RouterLink } from 'vue-router';
import { useI18n } from 'vue-i18n'
import BaseForm from '@components/BaseForm.vue';
import BaseInput from '@components/BaseInput.vue';

const { t } = useI18n()


</script>

<template>
    <div id="mainDiv" class="w-full p-8 gap-8 h-fit min-h-screen text-primary flex truncate">
        <BaseForm :title="t('title')" class="sm:w-lg md:w-xl lg:w-xl xl:w-3xl block m-auto z-1">
            <div class="flex flex-col">
                <label for="email" class="m-1">{{ t('email') }}</label>
                <BaseInput type="email" :placeholder="t('email')"></BaseInput>
            </div>
            <div class="flex flex-col">
                <label for="email" class="m-1">{{ t('password') }}</label>
                <BaseInput type="email" :placeholder="t('password')"></BaseInput>
            </div>
            <RouterLink class="text-center font-medium">{{ t('exists') }}</RouterLink>

            <button class="bg-button-special p-2 rounded-xl font-bold text-xl">{{ t('next') }}</button>

        </BaseForm>
    </div>
</template>

<style scoped>
#mainDiv{
    background-color: #FFF4DE;
}
</style>

<i18n>
{
  en: {
    title: 'Registration',
    email: 'Email address',
    password: 'Password',
    exists: 'Forgot password?',
    next: 'Submit'
  },
  hu: {
    title: 'Bejelentkezés',
    email: 'Email cím',
    password: 'Jelszó',
    exists: 'Van már fiókod?',
    next: 'Tovább'
  }
}
</i18n>
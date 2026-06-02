<template>
<AppNavigation/>

<router-view v-slot="{Component}">
    <component :is="Component"/>
</router-view>
</template>

<script setup lang="ts">
import AppNavigation from './components/AppNavigation.vue';



</script>
<template>
    <div class="card text-center">
        <img :src="Product.image" alt="product thumb" class="thumb">
        <p class="font-bold text-gray-500 m-4 truncate"> {{ Product.title }}</p>
        <NuxtLink :to="`/products/${Product.id}`">
            <p class="btn my-4">View details</p>
        </NuxtLink>
    </div>
</template>

<script setup>
    const { Product } = defineProps(['Product']) 
</script>

<style  scoped>
    .thumb {
        max-height: 120px;
        max-width: 70%;
        margin: 0 auto;
    }
</style>
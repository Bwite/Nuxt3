<template>
    <div>
        <div class="grid grid-cols-4 gap-5">
            <div v-for="oneProduct in Products">
                <!--code below is a NuxtLink to output a product from products. the ${} is naming of a variable in Nuxt-->
                <ProductCard :Product="oneProduct" />
                
            </div>
            
        </div>
    </div>
</template>

<script setup>
    definePageMeta({
        layout: 'products'
    })
    //useFetch is a composable that fetches data from an API
    //products is a variable that holds the data fetched from the API
    const {data: Products} = await useFetch('https://fakestoreapi.com/products')
    useHead({
        title: 'Bwite`s Clothing Store',
        meta: [
            { name: 'description', content: 'clothes' }
        ]})
</script>

<style lang="scss" scoped>
h2{
    margin-bottom: 20px;
    font-size: 36px;
}
p {
    margin: 20px 0;
}
</style>
<template>
    <div>
        <head>
            <title> Nuxt3 shop | {{ Product.title }}</title>
            <meta name="description" :content=" Product.description"/>
        </head>
        <ProductDetails :Product="Product" />

    </div>
</template>

<!--so the const{id}=useRoute().params passes a variable-->
<script setup>
    const{id}=useRoute().params
    //both ways of writing the URI work
    const uri = `https://fakestoreapi.com/products/${id}`
    //const uri = `https://fakestoreapi.com/products/` + id

    //fetch the product details from the API
    //const {data: Product} = await useFetch(uri, {key: id})
    const {data: Product} = await useFetch(uri)

    if(!Product.value) {
        throw createError({
            statusCode: 404,
            message: 'Product not found', fatal: true
        })
    }

    definePageMeta({
        layout: 'products'
    })
</script>

<style lang="scss" scoped>

</style>
<template>
    <div>
        

        <h2>About</h2>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime fugiat ad blanditiis libero inventore quibusdam. Aliquid itaque commodi exercitationem quidem, atque reprehenderit error recusandae explicabo libero ratione, hic animi fugiat!</p>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero dolores assumenda, nesciunt quidem aperiam repudiandae distinctio, adipisci cum maxime omnis facere quam odio, velit praesentium temporibus ratione in quod reprehenderit?</p>
        <div>{{ data }}</div>
    </div>
</template>

<script setup>
    const {data} = await useFetch('/api/currency/ZMW',{
        
    })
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
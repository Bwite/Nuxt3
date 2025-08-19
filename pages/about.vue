<template>
    <div>
        

        <h2>About</h2>
        <p>The day that this was written, side note- yes it is an ecommerce website with the current zmw to dollar rate. but then the day this was written i'd spend my morning exploring the books of wisdom, Job, Proverbs and Eccleastes.. i likely spelt that wrongly. Well on the morning of, I learnt a lot reading and listening to the stories around the books. esp for eccleastes, because at points i think i've had similar thoughts, so truly i questioned if the author was wise, but then i realised the author and the teacher, are two different people. the teacher, who comes accross as a critic is not the author. atleast thats what i learnt. much of the book is from the lens of the teacher, but the author is there in the background to remind us that the meaning of life is comes from God almighty, the creator of Heaven and Earth.</p>
        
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
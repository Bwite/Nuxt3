import { getQuery, readBody } from 'h3'
export default defineEventHandler(async (event) => {

    //handle query parameters
  //  const { name } = getQuery(event)

    //handle post data
    //const { age } = await readBody(event)

    const { data } = await $fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_WOXo3udfvVOct6Jo4IahjTnyFbLCf6WXvgbyzoXn')

    return data
})
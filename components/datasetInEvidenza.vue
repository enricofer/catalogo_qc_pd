<script lang="ts" setup>
    const config = useRuntimeConfig()
    const baseAPI = config.public.rapperProxy // see nuxt.config.ts
    const { data, error } = await useFetch(baseAPI + 'qc/dataset/');
    const rootPath = config.app.baseURL

    if (error.value) {
    console.error('Errore API:', error.value)
    }

</script>

<template>
    <div >
        <h2 class="title-small-semi-bold"><span>QUADRO CONOSCITIVO</span></h2>
        <ul class="link-list t-primary" v-if="data">
            <li v-for="item in data.trending" :key="item.id" class="mb-3 mt-3"><a class="list-item ps-0 title-medium" :href="rootPath + 'dataset/'+item.dataset"><span>{{ item.dataset }}<br/>{{ item.descrizione }}</span></a></li>

            <!---->
        </ul>
        <p v-if="error">ERRORE DI CONNESSIONE API:  {{ error }}</p>
    </div>
</template>
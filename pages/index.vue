<script lang="ts" setup>

const config = useRuntimeConfig()
const rootPath = config.app.baseURL
const baseAPI = config.public.rapperProxy
const { data, error } = await useFetch(baseAPI + 'codifica/piano/strumenti/HP/');

if (error.value) {
  console.error('Errore API:', error.value)
}

console.log("HP", data)

</script>

<template>
    <div>

        <div class="container">

                <div class="row ">
                    <div class="col-12 col-lg-10">
                        <div role="navigation" class="cmp-breadcrumbs">
                        <nav aria-label="breadcrumb" class="breadcrumb-container">
                            <ol data-element="breadcrumb" class="breadcrumb p-0">
                            <li class="breadcrumb-item"><a :href="rootPath">Home</a></li>
                            </ol>
                        </nav>
                        </div>
                    </div>
                </div>

            <div class="row">
                <div class="col-12 col-lg-12">
                <div class="cmp-hero">
                    <section class="it-hero-wrapper bg-white align-items-start">
                        <div class="it-hero-text-wrapper pt-0 ps-0 pb-3 pb-lg-3">
                            <h1 data-element="page-name" class="text-black">{{ data.titolo }}</h1>
                            <h3 class="text-black">{{ data.sottotitolo }}</h3>
                            <div class="hero-text">
                                
                            </div>

                            <!---->
                        </div>
                    </section>
                </div>

                                <p v-html="data.descrizione"></p>
                                <ul class="list-group list-group-flush">

                                    <template v-for="sezione in data.contenuti" :key="sezione.id">
                                        <h3>{{ sezione.sezione }}</h3>
                                        <li class="list-group-item" v-for="elaborato in sezione.elaborati" :key="elaborato.id">
                                            <a :href="elaborato.href">
                                                <h2>{{ elaborato.denom }}</h2>
                                            </a>
                                        </li>
                                    </template>

                                </ul>
                </div>
            </div>
        </div>

        <div class="bg-grey-card">
            <div class="container">
                <div class="row">

                <div class="col-12">
                    <h2 class="title-xxlarge mb-4 mt-5 mb-lg-10"> Attività in evidenza </h2>
                </div>

                <div class="col-12 col-lg-4 pt-30 pt-lg-5 ps-lg-3 order-first order-md-last pb-lg-1">
                    <div class="link-list-wrap">
                        <pianiInEvidenza></pianiInEvidenza>
                    </div>
                </div>

                <div class="col-12 col-lg-4 pt-30 pt-lg-5 ps-lg-3 order-first order-md-last pb-lg-1">
                    <div class="link-list-wrap">
                        <puaInEvidenza></puaInEvidenza>
                    </div>
                </div>

                <div class="col-12 col-lg-4 pt-30 pt-lg-5 ps-lg-3 order-first order-md-last pb-lg-1">
                    <div class="link-list-wrap">
                        <datasetInEvidenza></datasetInEvidenza>
                    </div>
                </div>

                </div>
            </div>
        </div>


    </div>
</template>

<style scoped>
</style>
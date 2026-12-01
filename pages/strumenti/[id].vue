
<script lang="ts" setup>

const config = useRuntimeConfig()
const baseAPI = config.public.rapperProxy

const { id } = useRoute().params;

//const { data } = await useFetch(baseAPI + 'piano/?tipologia=PI');

const { data: piano } = await useFetch(baseAPI + 'codifica/piano/strumenti/'+id+'/');

const { data: crono } = await useFetch(baseAPI + 'codifica/piano/?tipologia='+id);

const rootPath = config.app.baseURL

console.log("PIANO", piano.value)

console.log("DATA",crono.value)

</script>

<template>
    <div>
        <div class="container">

            <div class="row ">
                <div class="col-12 col-lg-10">
                    <div role="navigation" class="cmp-breadcrumbs">
                        <nav aria-label="breadcrumb" class="breadcrumb-container">
                            <ol data-element="breadcrumb" class="breadcrumb p-0">
                            <li class="breadcrumb-item"><a :href="rootPath">Home</a><span class="separator">/</span></li>
                            <li class="breadcrumb-item">
                                <!----><!---->
                            </li><li class="breadcrumb-item active">{{ piano.titolo }}</li>
                            <!----><!----><!---->
                            </ol>
                        </nav>

                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-12 col-lg-12">
                    <div class="cmp-hero">
                        <section class="bg-white align-items-start">
                            <div class="pt-0 ps-0 pb-4 pb-lg-60">
                                <h1 data-element="page-name" class="text-black">{{ piano.titolo }}</h1>
                                <h3 class="text-black">{{ piano.sottotitolo }}</h3>
                                <p v-html="piano.descrizione"></p>
                                <div class="row">
                                    <div class="col-12 col-lg-5 order-2 order-lg-1">
                                        <ul class="list-group">
                                            
                                            <div v-for="sezione in piano.contenuti"><h4>{{ sezione.sezione }}</h4>
                                                <a v-for="elaborato in sezione.elaborati" :href="elaborato.href" class="" aria-current="true">
                                                    <div class="d-flex w-100">
                                                        <strong class="sigla">{{ elaborato.sigla }}</strong>
                                                        <p class="denom">{{ elaborato.denom }}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        
                                        </ul>
                                        <div class="list-group">
                                        </div>
                                    </div>
                                    <div class="col-12 col-lg-7 order-1 order-lg-2">
                                        <div class="w-100 piano-map-square">
                                            <pianoMap 
                                                piano="" 
                                                :tipologia="piano.sigla" 
                                                :wms="piano.layers" 
                                                :extent="[1722913.8576,5029380.1826,1727870.7946,5034159.0261]">
                                            </pianoMap></div>
                                        <p>Rappresentazione Cartografica</p>
                                    </div>
                                </div>
                                <!---->
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <div class="bg-grey-card">
                <div class="container">
                    <div class="row" v-if="crono">
                        <div class="col-12">
                            <h2 class="title-xxlarge mb-4 mt-5 mb-lg-10">Cronologia dell'attività di pianificazione</h2>
                        </div>
                        <div class="col-12 col-lg-12 pt-30 pt-lg-5 ps-lg-5 order-first order-md-last pb-lg-5">
                            <div class="link-list-wrap">
                            <ul class="link-list t-primary mb-4">
                                <li v-for="(vari, index) in crono.piani"  class="mt-3">
                                    <a class="list-item ps-0 title-medium" :href="rootPath +'piano/' + vari.id_pua +'/'" ><span>{{vari.data_stato}} {{ vari.denominazione }} {{ ( vari.stato != 'approvato' ? vari.stato : '')}}</span></a>
                                </li>

                                <!---->
                            </ul>
                            <!----><!---->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<style scoped>
.scarica {
  background-color: #006242 !important;
  color: white;
  padding-left: 15px;
}

.bg-grey-card {
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

.piano-map-square {
  width: 100%;
  aspect-ratio: 1 / 1;
}

.sigla {
  margin-right: 10px;
  min-width: 45px;
}

.denom {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4em;      /* altezza di una riga */
  max-height: 2.8em;   
  margin-bottom: 0px !important;
  min-width:300px;
}
</style>
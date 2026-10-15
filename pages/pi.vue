
<script lang="ts" setup>

const config = useRuntimeConfig()
const baseAPI = config.public.rapperProxy

const { data } = await useFetch(baseAPI + 'codifica/piano/?tipologia=PI');

console.log("DATA",data.value)

const rootPath = config.app.baseURL

const piano = {
    "titolo": "Piano degli Interventi",
    "sottotitolo": "Vigente",
    "sigla": "PI",
    "descrizione": "Il Piano degli interventi (Pi) disciplina l'assetto edilizio e lo sviluppo in generale del territorio comunale.<br/>Il Piano degli Interventi si presenta come uno strumento flessibile a disposizione dell’Amministrazione chiamata a gestirne direttamente l\’attuazione, in un contesto in continua evoluzione, scegliendo anche di volta in volta i temi al fine di attuare un processo di rinnovamento all’interno del quadro degli obiettivi fissati dal PAT sul quale dovranno essere radicate tutte le varianti al P.I.<br/>La consultazione permette di analizzare le destinazioni urbanistiche, i vincoli e le normative da applicare ad una zona specifica. La visione del Piano degli interventi è articolata in: elaborati grafici e normativi, schede interventi, elaborati di indirizzo per la qualità urbanistica, architettonica e la mitigazione ambientale, elaborati descrittivi e di valutazione."
}

const contenuti = [
    {
        "sezione": "",
        "elaborati": [
        ]
    },
    {
        "sezione": "ELABORATI GRAFICI",
        "elaborati": [
            {
                "sigla": "A1",
                "denom": "Usi e modalità di intervento. Intero territorio comunale 1:5000",
                "tipo": "tavole",
                "href": "/pianificazione/dataset/b0510001_A1UsiEModalita5000/"
            },
            {
                "sigla": "A2",
                "denom": "Usi e modalità di intervento. Centro storico",
                "tipo": "tavole",
                "href": "/pianificazione/dataset/b0510001_A1UsiEModalita5000/"
            },
            {
                "sigla": "A3",
                "denom": "Centro urbano e aree degradate ai fini commerciali (LR 50/2012) 1:10000",
                "tipo": "tavola",
                "href": "/pianificazione/dataset/b0510003_A3LR50CenUrbAreeDeg/"
            },
            {
                "sigla": "A4",
                "denom": "Ambiti di Urbanizzazione Consolidata e consumo di suolo (LR 14/2017) 1:10000",
                "tipo": "tavola",
                "href": "#"
            },
        ]
    },
    {
        "sezione": "ELABORATI NORMATIVI",
        "elaborati": [
            {
                "sigla": "B1",
                "denom": "Norme Tecniche Operative (NTO)",
                "tipo": "documento",
                "href": "/pianificazione/dataset/d10_NormeTecnichePI/"
            },
            {
                "sigla": "B3",
                "denom": "Registro Comunale Elettronico dei Crediti Edilizi (RECRED)",
                "tipo": "scheda",
                "href": "/pianificazione/dataset/d14_RegistroCrediti/"
            },
            {
                "sigla": "B4",
                "denom": "Registro del consumo di suolo (LR 14/2017)",
                "tipo": "",
                "href": "#"
            },
        ]
    },
    {
        "sezione": "SCHEDE INTERVENTI",
        "elaborati": [
            {
                "sigla": "C1-5",
                "denom": "Schede interventi (APP, L, R, E, ERP)",
                "tipo": "schede",
                "href": "/pianificazione/dataset/b0510005_CSchedeInterventi/" 
            },
        ]
    },
    {
        "sezione": "ELABORATI DI INDIRIZZO",
        "elaborati": [
            {
                "sigla": "D1-5",
                "denom": "Prontuario per la qualità urbanistica, architettonica e la mitigazione ambientale, Città dei rioni, Assi storici, Architetture del 900, paesaggio",
                "tipo": "schede",
                "href": "/pianificazione/dataset/b0510006_DQualitaUrbArchAmb/"
            },
        ]
    },
    {
        "sezione": "ELABORATI DESCRITTIVI",
        "elaborati": [
            {
                "sigla": "E1",
                "denom": "Relazione tecnica",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/NUOVO_PI/Elaborati_adeguati/E1_RelazioneGenerale-signed.pdf"
            },
            {
                "sigla": "E2",
                "denom": "Relazione sulla città dei rioni",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/NUOVO_PI/Elaborati_adeguati/E2_Relazione_CittaRioni-signed.pdf"
            },
        ]
    },
    {
        "sezione": "ELABORATI DI VALUTAZIONE",
        "elaborati": [
            {
                "sigla": "F1",
                "denom": "VAS Verifica di Assoggettabilità",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/NUOVO_PI/Elaborati_adeguati/F1_VAS_assoggettabilita-signed.pdf"
            },
            {
                "sigla": "F2",
                "denom": "VIncA Valutazione di Incidenza Ambientale",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/NUOVO_PI/Elaborati_adeguati/F2_VIncA_dichiarazione-signed.pdf"
            },
            {
                "sigla": "F3",
                "denom": "Valutazione di compatibilità idraulica",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/NUOVO_PI/Elaborati_adeguati/F3_VCI-signed.pdf"
            },
            {
                "sigla": "F4",
                "denom": "ERIR Elaborato tecnico Rischio di Incidente Rilevante ",
                "tipo": "documento",
                "href": "https://urbanistica.comune.padova.it/dbtman/documenti/?target=https://www.comune.padova.it/urbanistica/PI%20VIGENTE%20AGGIORNAMENTO%2020%20GENNAIO%202025/F4_ERIR.pdf"
            },
        ]
    },
    {
        "sezione": "BANCA DATI ALFANUMERICA",
        "elaborati": [
            {
                "sigla": "G",
                "denom": "Quadro conoscitivo",
                "tipo": "datasets",
                "href": "/pianificazione/catalogo/"
            },
            {
                "sigla": "",
                "denom": "Geoportale",
                "tipo": "",
                "href": "https://cartografia.comune.padova.it/portal/apps/webappviewer/index.html?id=ab58fd8c40284157bd50938daea87837"
            },
        ]
    }
]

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
                                    <div class="col-5 col-lg-5">
                                        <ul class="list-group">
                                            
                                            <div v-for="sezione in contenuti"><h4>{{ sezione.sezione }}</h4>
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
                                    <div class="col-7 col-lg-7">
                                        <div class="w-100 piano-map-square"><pianoMap piano="" :tipologia="piano.sigla"></pianoMap></div>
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
                    <div class="row">
                        <div class="col-12">
                            <h2 class="title-xxlarge mb-4 mt-5 mb-lg-10">Cronologia dell'attività di pianificazione</h2>
                        </div>
                        <div class="col-12 col-lg-12 pt-30 pt-lg-5 ps-lg-5 order-first order-md-last pb-lg-5">
                            <div class="link-list-wrap">
                            <ul class="link-list t-primary mb-4">
                                <li v-for="(vari, index) in data.piani"  class="mt-3">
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
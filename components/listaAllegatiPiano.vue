<script lang="ts" setup>

const url = useAttrs().href;
const label = useAttrs().label;

console.log("URL", url, "LABEL", label)

const config = useRuntimeConfig()
const basehost = config.public.host

const { data } = await useFetch(url);

console.log(data)

const isMultiLink = computed(() => data.value.files.length > 1)

const isValidKey = computed((k) => k != 'icon' && k != 'url')

const aHref = computed(() => data.value?.files?.[0])

//const links = computed(() => data.value?.files)

const links = computed(() =>
  [...(data.value?.files ?? [])].sort((a, b) => a.name.localeCompare(b.name))
)

//if (isDirectLink) {
//    const a_href = data.value.files[0].url
//}

const rootPath = config.app.baseURL

const showFilesTable = ref(false)

console.log(basehost,rootPath, url)

console.log("linKS", label,data.value)
console.log("aHref", label, aHref)

function downloadSingleFile(f: string) {
    console.log("download:",basehost + f)
    window.open(basehost + f, "_blank");
}

</script>

<template>
    <div class="">
        <div class="list-item ps-0 title-medium col-6"  @click="downloadSingleFile(aHref)" v-if="!isMultiLink" >{{ label }}</div>
        <div class="list-item ps-0 title-medium col-6"  @click="showFilesTable = !showFilesTable" v-if="isMultiLink" >{{ label }}</div>
        <div class="table-responsive col-12 pl-5 ml-5" v-if="isMultiLink && showFilesTable">
            <table class="table table-striped">
                
                <thead>
                    <tr>
                        <!--
                        <th scope="col">File</th>
                        <th scope="col">Modificato</th>
                        <th scope="col">Bytes</th>
                        -->
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="l in links" :key="l" v-on:click="downloadSingleFile(l.url)">
                        <!-- <th v-for="([field, value]) in Object.entries(l)" v-if="field =='url' && field" :key="field" scope="row"><small>{{ value }}</small></th> -->
                        <td scope="row"><span class="list-item"><small>{{ l.name }}</small></span></td>
                        <td scope="row"><small>{{ l.date }}</small></td>
                        <td scope="row"><small>{{ l.size }}</small></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
.list-item {
  cursor: pointer !important;
}
</style>
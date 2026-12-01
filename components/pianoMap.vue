<script lang="ts" setup>

import proj4 from 'proj4';
import {register} from 'ol/proj/proj4.js';
import {getCenter} from 'ol/extent';
import Map from 'ol/Map.js';
import View from 'ol/View.js';
import OSM from 'ol/source/OSM.js';
import TileLayer from 'ol/layer/Tile.js';
import TileWMS from 'ol/source/TileWMS.js';
import VectorSource from 'ol/source/Vector.js';
import VectorLayer from 'ol/layer/Vector.js';
import Collection from 'ol/Collection.js';
import {Circle, Fill, Stroke, Style} from 'ol/style.js';
import GeoJSON from 'ol/format/GeoJSON.js';
import {buffer} from 'ol/extent';
import LayerSwitcher from "ol-ext/control/LayerSwitcher"

import { ref, useTemplateRef, onMounted, reactive } from 'vue'

const pianoItem = useAttrs().piano;
const tipologia = useAttrs().tipologia;
const wms_layers = useAttrs().wms;
const extent = useAttrs().extent;

const queryResult = reactive({
    features: []
})



onMounted(async () => {

    const mapElementRef2 = useTemplateRef("mapElementRef");
    const mapElementRef = ref(null)
    console.log("mapElement2", mapElementRef, mapElementRef.value, mapElementRef2);

    proj4.defs("EPSG:3003","+proj=tmerc +lat_0=0 +lon_0=9 +k=0.9996 +x_0=1500000 +y_0=0 +ellps=intl +towgs84=-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68 +units=m +no_defs");
    register(proj4);
    const pdExtent = [1716014, 5023919, 1737137, 5038662];

    const pi_lyr = new TileLayer({
        //extent: pdExtent,
        title: 'Piano degli Interventi vigente',
        visible: true,
        baseLayer: true,
        source: new TileWMS({
            url: 'https://urbanistica.comune.padova.it/mapproxy',
            projection: 'EPSG:3003',
            params: {layers: 'PI2030'}
        })
    });

    function polygonStyleFunction(feature, resolution) {
        return new Style({
            stroke: new Stroke({
                color: '#1f78b4',
                width: 5,
                lineDash: [10, 10], // Dash pattern: 10px dash, 10px space
                lineDashOffset: 0 // Optional: starting offset
            }),
            fill: new Fill({
                color: 'rgba(255, 255, 255, 0.3)'
            }),
        });
    }

    let pianoFeats = new Collection()

    if (pianoItem) {
        pianoFeats = new Collection( new GeoJSON().readFeatures(pianoItem.geometry))
    } 

    const perimPiano = new VectorLayer({
        source: new VectorSource({
            /*format: ol.format.GeoJSON(),*/
            //url: params.polyJSON
            features: pianoFeats
        }),
        title: 'Perimetro piano',
        style: polygonStyleFunction
    });


    const base_osm = new TileLayer({
        title: 'OpenStreetMap',
        baseLayer: true,
        visible: false,
        source: new OSM(),
    });

    let layers

    console.log("wms_layers",wms_layers, !!wms_layers)

    if(wms_layers) {
        console.log("SI")
        layers = [ base_osm ];
        wms_layers.forEach((item, i) => {
            const new_wms = new TileLayer({
                //extent: pdExtent,
                title: item.titolo,
                visible: item.visible ? true : false,
                baseLayer: item.baseLayer ? true : false,
                source: new TileWMS({
                    url: item.endpoint,
                    projection: 'EPSG:3003',
                    params: {layers: item.wms_layers}
                })
            });
            layers.push(new_wms)
        });

    } else {
        console.log("NO")
        const base_lyr = new TileLayer({
            //extent: pdExtent,
            title: 'DB topografico',
            visible: true,
            source: new TileWMS({
                url: 'https://urbanistica.comune.padova.it/mapproxy',
                projection: 'EPSG:3003',
                params: {layers: 'PI2030_base'}
            })
        });

        layers = [
            base_osm,
            pi_lyr,
            base_lyr
        ]

    }


    if (tipologia === 'PUA') {
        const raster_lyr = new TileLayer({
            //extent: pdExtent,
            title: 'PUA raster',
            visible: true,
            //type: 'base',
            source: new TileWMS({
                url: 'https://urbanistica.comune.padova.it/mapproxy',
                projection: 'EPSG:3003',
                params: {layers: 'PUA'}
            })
        });
          layers.push(raster_lyr)
    }

    if (pianoItem) {
        layers.push(perimPiano)
    }

    console.log("OPENLAYERS", layers)

    const map = new Map({
        layers: layers,
        view: new View({
            center: getCenter(pdExtent),
            zoom: 13,
            projection: 'EPSG:3003',
        }),
        target: 'mapa'
    });


    const switcher = new LayerSwitcher;
    map.addControl(switcher);
    if (extent) {
        console.log("extent", extent)
        map.getView().fit(extent);
    } else if (pianoItem) {
        map.getView().fit(buffer(perimPiano.getSource().getExtent(),50));
    } else {
        map.getView().fit(buffer([1719679,5024842,1732966,5037745],500));
    }
    //map.getView().fit(pdExtent)
})

</script>

<template>
    <div id="mapa" ref="mapElementRef" class="map-container"></div>
</template>

<style>
    @import '~/node_modules/ol/ol.css';
    @import '~/node_modules/ol-ext/dist/ol-ext.css';

    .hero-text {
        max-width: unset !important;
    } 

    .ol-layerswitcher .panel li label span {
        color: black !important;
    } 

</style>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  background-color: rgb(235, 238, 240);
}
</style>
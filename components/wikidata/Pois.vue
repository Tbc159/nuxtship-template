<script setup>
const props = defineProps(["brandwikidata"]);
const brandwikidata = props.brandwikidata;

const url_api = useOverpass(
  `area(id:3600365331)->.searchArea;(node["brand:wikidata"="${brandwikidata}"](area.searchArea);way["brand:wikidata"="${brandwikidata}"](area.searchArea);)`,
  { timeout: 60, out: "out meta;" },
);

const { pending, data, error } = await useLazyFetch(url_api, {
  lazy: true,
  server: false,
});

</script>
<template>
	<div v-if="pending">
		<UiSkeleton />
    </div>
	<div v-else class="my-6">
		<OstMap :pois="data.elements" />

		<OnwListapoi :datapois="data.elements" />
		<!-- <div v-for="poi in data.elements">
			<OnwLinelink :poi="poi" />
		</div> -->
	</div>
</template>
<script setup>
const { id } = useRoute().params;
const url_api = useOverpass(`relation(id:${id})`, { out: "out meta;" });

/* This call is performed before hydration */
// var { data } = await useFetch(url_api);

/* This call will only be performed on the client */
const { pending, data, error } = await useLazyFetch(url_api, {
  lazy: true,
  server: false,
});

const isLoading = computed(() => (process.server ? true : pending.value));

// this call will be performed server side
// const { data } = await useAsyncData("data", () => $fetch(url_api,));

definePageMeta({
  layout: "main",
});
</script>

<template>
  <LandingContainer>
    <div v-if="isLoading">
      <UiSkeleton />
    </div>
    <div v-else>
      <OsrPage v-if="data?.elements.length > 0" :data="data?.elements[0]" />
    </div>
    <LandingDisclaimer />
  </LandingContainer>
</template>

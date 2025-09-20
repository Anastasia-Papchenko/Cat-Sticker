<script setup lang="ts">
  const { data: catImages, error } = await useFetch<string[]>('/api/cats', { server: true });
</script>

<template>
  <main class="page">
    <header class="page__header">
      <NuxtLink class="page__header__link" to="/">
        ◀ На главную
      </NuxtLink>
    </header>

    <section class="content_cat">
      <article v-for="i in 12" :key="i" class="block_cat">
        <h2>Секция {{ i }}</h2>
        <p>Текст-заглушка</p>
      </article>
    </section>

    <Sticker :images="error ? [] : (catImages || [])" />
  </main>
</template>

<style src="assets/styles/sticker.scss" lang="scss" scoped></style>
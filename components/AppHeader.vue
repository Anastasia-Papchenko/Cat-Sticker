<script setup lang="ts"></script>

<template>
  <header class="app-header" role="banner">
    <div class="container app-header__row">
        <NuxtLink to="/" class="app-header__brand">
            <img
                src="/logo.jpg"
                alt="LUIS+"
                class="app-header__logo"
                decoding="async"
                fetchpriority="high"
            />      
        </NuxtLink>

      <nav class="app-header__nav" aria-label="Основная навигация">
        <NuxtLink to="/" class="app-header__link">Главная</NuxtLink>
        <NuxtLink to="/sticker" class="app-header__link">Стикер</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style src="./AppHeader.scss" lang="scss" scoped></style>



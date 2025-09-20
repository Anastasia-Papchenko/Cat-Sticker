<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps<{ images: string[] }>();

const isOpen = ref(false);
const currentIndex = ref<number | null>(null);

function openModal(idx: number) {
  currentIndex.value = idx;
  isOpen.value = true;
  document.documentElement.style.overflow = 'hidden'; 
}
function closeModal() {
  isOpen.value = false;
  currentIndex.value = null;
  document.documentElement.style.overflow = '';
}
function next() {
  if (currentIndex.value === null) return;
  currentIndex.value = (currentIndex.value + 1) % props.images.length;
}
function prev() {
  if (currentIndex.value === null) return;
  currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length;
}
function onKey(e: KeyboardEvent) {
  if (!isOpen.value) return;
  if (e.key === 'Escape') closeModal();
  else if (e.key === 'ArrowRight') next();
  else if (e.key === 'ArrowLeft') prev();
}

onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey);
  document.documentElement.style.overflow = '';
});
</script>

<template>
  <aside class="sticker" aria-label="Анимированный стикер с котами">
    <div class="sticker__header">
      <span class="sticker__emoji"> 🐈 </span>
      <span class="sticker__title">Котики</span>
    </div>

    <div class="sticker__content">
      <div v-if="!images.length" class="sticker__fallback">Загружаем...</div>

      <ul v-else class="gallery">
        <li v-for="(src, idx) in images" :key="idx" class="gallery__item">
          <img
            :src="src"
            :alt="`Cat #${idx + 1}`"
            loading="lazy"
            referrerpolicy="no-referrer"
            @click="openModal(idx)"
          />
        </li>
      </ul>
    </div>
  </aside>

  <div
    v-if="isOpen && currentIndex !== null"
    class="img-modal"
    role="dialog"
    aria-modal="true"
    aria-label="Просмотр изображения"
    @click.self="closeModal"
  >
    <div class="img-modal__close" aria-label="Закрыть" @click="closeModal">×</div>
    <div class="img-modal__nav img-modal__nav--prev" aria-label="Предыдущее" @click="prev">◀</div>

    <figure class="img-modal__figure">
      <img :src="images[currentIndex]" :alt="`Cat #${currentIndex + 1}`" />
    </figure>

    <div class="img-modal__nav img-modal__nav--next" aria-label="Следующее" @click="next">▶</div>
  </div>
</template>

<style src="./Sticker.scss" lang="scss" scoped></style>

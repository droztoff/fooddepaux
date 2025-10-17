<template>
  <div class="wrap-image">
    <img
      ref="imageRef"
      :src="props.data.thumbnail"
      :alt="props.alt || 'image'"
      class="inner-img"
      crossorigin=""
    />
  </div>
</template>

<script setup lang="ts">
import type { Image } from "types"

interface Props {
  data: Image
  alt?: string
  onlyMedium?: boolean
}

const { detectDevice } = useDetectDevice()
const { $ScrollTrigger: st } = useNuxtApp()
const props = defineProps<Props>()

const isMobile = ref(false)
const imageRef = ref<HTMLImageElement | null>(null)
const triggerInstance = ref<null | ScrollTrigger>(null)

function initLazyImage() {
  triggerInstance.value = st.create({
    trigger: imageRef.value,
    start: "top 95%",
    end: "top 95%",
    once: true,
    onEnter() {
      if (imageRef.value) {
        imageRef.value.src = isMobile.value
          ? props.data.medium
          : props?.onlyMedium
          ? props.data.medium
          : props.data.normal
      }
    },
  })
}

onMounted(() => {
  isMobile.value = detectDevice("mobile")

  nextTick(() => {
    initLazyImage()
  })
})

onBeforeUnmount(() => {
  triggerInstance.value?.kill()
})
</script>

<style scoped lang="scss">
.wrap-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>

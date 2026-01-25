<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { Check } from 'lucide-vue-next'
// import { computed } from 'vue'

const props = defineProps<{
  checked?: boolean
}>()

const emit = defineEmits<{
  'update:checked': [value: boolean]
}>()

const handleClick = () => {
  emit('update:checked', !props.checked)
}
</script>

<template>
  <button
    type="button"
    role="checkbox"
    :aria-checked="checked"
    :data-state="checked ? 'checked' : 'unchecked'"
    class="peer h-5 w-5 shrink-0 rounded-md border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ease-in-out flex items-center justify-center"
    :class="{
      'bg-primary border-primary': checked,
      'bg-background': !checked,
    }"
    @click="handleClick"
  >
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="scale-0 opacity-0"
      enter-to-class="scale-100 opacity-100"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="scale-100 opacity-100"
      leave-to-class="scale-0 opacity-0"
    >
      <Check v-if="checked" class="h-4 w-4 text-primary-foreground" :stroke-width="3" />
    </Transition>
  </button>
</template>

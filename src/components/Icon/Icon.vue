<template>
  <i class="plus-icon" :class="{ [`plus-icon--${type}`]: type }">
    <font-awesome-icon v-bind="filterProps"></font-awesome-icon>
  </i>
</template>

<script setup>
import proObj from './props'
import { omit } from 'lodash-es';
import { computed } from 'vue';

defineOptions({
  name: 'UiPlus-Icon'
})

const props = defineProps(proObj)

// 过滤不需要的属性
const filterProps = computed(() => omit(props, ['type']))

</script>

<style lang="scss" scoped></style>

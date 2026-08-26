<template>
  <transition name="dialog-fade">
    <div v-show="visible" class="plus-dialog_wrapper">
      <!-- 这一层主要是控制对话框的宽度和高度 -->
      <div class="plus-dialog" :style="{ width, marginTop: top }">
        <!-- 头部 -->
        <div class="plus-dialog_header">
          <slot name="title">
            <span class="plus-dialog_title">{{ title }}</span>
          </slot>
          <!-- 关闭按钮 -->
          <button class="plus-dialog_headerbtn" @click="clickHandle">
            <Plus-Icon icon="xmark" />
          </button>
        </div>
        <!-- 中间内容部分，就是一个默认插槽 -->
        <div class="plus-dialog_body">
          <slot />
        </div>
        <!-- 底部部分，也是一个插槽，是一个具名插槽 -->
        <div class="plus-dialog_footer" v-if="$slots.footer">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </transition>


</template>

<script setup>
import propsObj from "./props"

defineOptions({
  name: 'UiPlus-Dialog'
})

defineProps(propsObj)
const emit = defineEmits(['close'])

const clickHandle = () => {
  emit('close')
}
</script>

<style lang="scss" scoped></style>

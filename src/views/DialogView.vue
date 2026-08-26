<template>
  <h1 class="row-title">对话框示例</h1>
  <div class="row">
    <!-- <Plus-Dialog type="primary" @click="() => { visible = true }">对话框一</Plus-Dialog> -->
    <button @click="visible = true">对话框一</button>
    <button @click="visible2 = true">对话框二</button>
    <button @click="visible3 = true">对话框三</button>
  </div>

  <Plus-Dialog v-model:visible="visible" @click="visible = false">这是一个基本的对话框</Plus-Dialog>

  <Plus-Dialog v-model:visible="visible2" @click="visible2 = false" title="这是一个自定义标题" width="30vw"
    top="40vh">这是一个基本的对话框</Plus-Dialog>


  <Plus-Dialog v-model:visible="visible3" @click="visible3 = false" title="这是一个自定义标题" width="30vw" top="40vh">这是一个基本的对话框
    <template #footer>
      <button @click="visible3 = false">取消</button>
      <button @click="visible3 = false">确定</button>
    </template>
  </Plus-Dialog>
</template>

<script setup>
import { ref } from 'vue';

const visible = ref(false)
const visible2 = ref(false)
const visible3 = ref(false)


</script>

<style lang="scss" scoped></style>

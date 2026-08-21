<template>
  <h1 class="row-title">普通引入</h1>

  <div class="row">
    <Plus-Icon icon="user"></Plus-Icon>
    <Plus-Icon icon="bars"></Plus-Icon>
    <Plus-Icon icon="file"></Plus-Icon>
    <Plus-Icon icon="filter"></Plus-Icon>
    <Plus-Icon icon="gear"></Plus-Icon>
    <Plus-Icon icon="barcode"></Plus-Icon>
  </div>

  <h1 class="row-title">设置不同的大小</h1>

  <div class="row">
    <Plus-Icon icon="user" size="xs"></Plus-Icon>
    <Plus-Icon icon="bars" size="lg"></Plus-Icon>
    <Plus-Icon icon="file" size="2xs"></Plus-Icon>
    <Plus-Icon icon="filter" size="xl"></Plus-Icon>
    <Plus-Icon icon="gear" size="2x"></Plus-Icon>
    <Plus-Icon icon="barcode" size="2xl"></Plus-Icon>

  </div>


  <h1 class="row-title">旋转与翻转</h1>

  <div class="row">
    <Plus-Icon icon="user" rotation="90" size="xl" />
    <Plus-Icon icon="bars" rotation="270" size="xl" />
    <Plus-Icon icon="shield-halved" rotation="180" size="xl" />
    <Plus-Icon icon="file" flip="horizontal" size="xl" />
    <Plus-Icon icon="filter" flip="vertical" size="xl" />
    <Plus-Icon icon="folder-open" flip="both" size="xl" />

  </div>


  <h1 class="row-title">动画效果</h1>

  <div class="row">
    <Plus-Icon icon="user" beat></Plus-Icon>
    <Plus-Icon icon="bars" beat-fade></Plus-Icon>
    <Plus-Icon icon="file" bounce></Plus-Icon>
    <Plus-Icon icon="filter" fade></Plus-Icon>
    <Plus-Icon icon="gear" spin></Plus-Icon>
    <Plus-Icon icon="barcode" shake></Plus-Icon>

  </div>

  <h1 class="row-title">添加自定义属性</h1>
  <div class="row">
    <Plus-Icon icon="user" size="xl" type="primary"></Plus-Icon>
    <Plus-Icon icon="bars" size="xl" type="success"></Plus-Icon>
    <Plus-Icon icon="file" size="xl" type="warning"></Plus-Icon>
    <Plus-Icon icon="filter" size="xl" type="danger"></Plus-Icon>
    <Plus-Icon icon="gear" size="xl" type="info"></Plus-Icon>
    <Plus-Icon icon="barcode" size="xl" color="skyblue"></Plus-Icon>
    <Plus-Icon icon="user-secret" size="xl" color="#7ec102"></Plus-Icon>
    <Plus-Icon icon="home" size="xl" color="#e47412"></Plus-Icon>
    <Plus-Icon icon="folder-open" size="xl" color="rgba(122,122,122, .5)"></Plus-Icon>
  </div>



</template>

<script setup>

</script>

<style lang="scss" scoped></style>

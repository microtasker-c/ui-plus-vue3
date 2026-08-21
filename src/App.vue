<template>
  <h1 class="title">封装类Element Plus组件库</h1>

  <nav class="nav">
    <router-link to="/">Icon</router-link>
    <router-link to="/card">Card</router-link>
    <router-link to="/dialog">Dialog</router-link>
  </nav>

  <div class="displayArea">
    <router-view></router-view>
  </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>
h1.title {
  text-align: center;
  margin-bottom: 2em;
  font-weight: 200;
}

.nav {
  display: flex;
  height: 50px;
  justify-content: space-evenly;
  align-items: center;
}

.displayArea {
  margin-top: 2em;
}

.active {
  border-bottom: 3px solid hsla(160, 100%, 37%, 1);
}
</style>

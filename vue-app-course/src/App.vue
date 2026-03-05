<template>
  <div class="app">
    <router-view></router-view>
    <!-- <div v-intersection>КЛИК</div> -->
  </div>
</template>

<script>
import {RouterView} from 'vue-router'
  export default {
    components: {
      RouterView
    }
  }
</script>

<style scoped>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  .app {
    padding: 20px;
  }
</style>
<template>
    <!-- <div class="pages-wrapper">
        <div @click="changePage(pageNumber)" v-for="pageNumber in totalPages" :key="pageNumber" class="page" :class="{'current-page': page === pageNumber }">{{ pageNumber }}</div>
    </div> -->
</template>

<script>
    // export default {
    //     name: 'my-pages',

    //     props: {
    //         page: {
    //             type: Number,
    //             default: 1
    //         },

    //         totalPages: {
    //             type: Number
    //         }
    //     },

    //     methods: {
    //         changePage(pageNumber) {
    //             this.$emit('update:page', pageNumber)
    //         },
    //     },

    //     emits: ['update:page']
    // }
</script>

<style scoped>
  /* .pages-wrapper{
    display: flex;
    margin-top: 15px;
  }

  .page {
    border: 2px solid black;
    padding: 20px;
    cursor: pointer;
  }

  .current-page {
    border: 5px solid teal;
  } */
</style>
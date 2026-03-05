<script>
import PostList from '../components/PostList.vue'
import PostForm from '../components/PostForm.vue'
import axios from 'axios'

  export default {
    components: {
      PostForm,
      PostList
    },

    data() {
      return {
        posts: [],
        dialogVisible: false,
        modificatorValue1: '',
        modificatorValue2: '',
        loadingPosts: true,
        selectedSort: '',
        searchQuery: '',
        page: 1,
        limit: 10,
        totalPages: 0,
        sortOptions: [
          {value: 'title', name: 'По названию'},
          {value: 'body', name: 'По содержимому'}
        ]
      }
    },

    methods: {
      createPost(post) {
        this.posts.unshift(post)
        this.dialogVisible = false
      },

      removePost(post) {
        this.posts = this.posts.filter(postAll => postAll.id !== post.id)
      },

      showDialog() {
        this.dialogVisible = true
      },

      // selectedPage() {
      //   this.loadPosts()
      // },

      async loadPosts() {
        try {
          setTimeout(async () => {
            let response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
              params: {
                _page: this.page,
                _limit: this.limit
              }
            })
            this.totalPages = Math.ceil(response.headers['x-total-count'] / this.limit)
            this.posts = response.data
            this.loadingPosts = false
          }, 1000)
        } catch (error) {
          console.log(error);
        }
      },

      async loadAllPosts() {
        try {
          this.page++
          setTimeout(async () => {
            let response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
              params: {
                _page: this.page,
                _limit: this.limit
              }
            })
            this.totalPages = Math.ceil(response.headers['x-total-count'] / this.limit)
            this.posts = [...this.posts, ...response.data]
            // this.loadingPosts = false
          }, 1000)
        } catch (error) {
          console.log(error);
        } finally {
        }
      }
    },

    mounted() {
      this.loadPosts()
      // console.log(this.$refs['observer'], this.$refs.observer);
      // let options = {
      //   rootMargin: "0px",
      //   threshold: 1.0,
      // };
      // let callback = (entries, observer) => {
      //   if(entries[0].isIntersecting && this.page < this.totalPages) {
      //     this.loadAllPosts()
      //   }
      // }
      // let observer = new IntersectionObserver(callback, options);
      // observer.observe(this.$refs['observer'])
    },

    computed: {
      sortedPost() {
        return [...this.posts].sort((a,b) => a[this.selectedSort]?.localeCompare(b[this.selectedSort])) 
        // ?. позволяет заменить ошибку ненайденного property на undefined
      },
// модели в computed не вычисляются реактивно
      searchedAndSortedPosts() {
        return this.sortedPost.filter((post) => post.title.toLowerCase().includes(this.searchQuery.toLowerCase()))
      }
    }

    // watch: {
    //   page() {
    //     this.loadPosts()
    //   }
    // }
  }
</script>

<template>
  <div>
    <h1>Страница с постами</h1>
    <div class="search-input">
        <my-input v-model="searchQuery" placeholder="Поиск..." class="input"></my-input>
    </div>
    <div class="app-btn">
      <my-button @click="showDialog">Создать пост</my-button>
      <my-select v-model="selectedSort" :options="sortOptions"></my-select>
    </div>
    <!-- <input type="text" v-model.trim="modificatorValue1"> обрезает пробелы до и после значения -->
    <!-- <input type="text" v-model.number="modificatorValue2"> делает из string с числами number -->
    <my-dialog v-model:show="dialogVisible"><post-form @create="createPost"></post-form></my-dialog>
    <post-list v-if="!loadingPosts" :posts="searchedAndSortedPosts" @remove="removePost"></post-list>
    <!-- <my-pages v-model:page="page" @update:page="selectedPage" :totalPages="totalPages"></my-pages> -->
    <!-- <div class="observer" ref="observer" style="margin-top: 20px;">Идет загрузка...</div> -->
    <div class="observer" v-intersection="loadAllPosts" style="margin-top: 20px;">Идет загрузка...</div>
  </div>
</template>

<style scoped lang="scss">
  .app-btn {
    margin: 15px 0;
    display: flex;
    justify-content: space-between;
  }

  .search-input {
    margin: 15px 0;
    display: flex;

    .input {
        width: 100%;
    }
  }
</style>

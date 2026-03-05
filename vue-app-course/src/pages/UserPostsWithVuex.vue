<script>
import PostList from '../components/PostList.vue'
import PostForm from '../components/PostForm.vue'
import {mapGetters, mapActions, mapMutations, mapState} from 'vuex'

  export default {
    components: {
      PostForm,
      PostList
    },

    data() {
      return {
        dialogVisible: false,
      }
    },

    methods: {
        ...mapActions({
            loadAllPosts: 'post/loadAllPosts',
            loadPosts: 'post/loadPosts',
            setSearchQuery: 'post/setSearchQuery',
            setSelectedSort: 'post/setSelectedSort',
            changeTest: 'post/changeTest'
        }),
        ...mapMutations({
            setPage:  'post/setPage'
        }),
      createPost(post) {
        this.posts.unshift(post)
        this.dialogVisible = false
      },

      removePost(post) {
        this.posts = this.posts.filter(postAll => postAll.id !== post.id)
      },

      showDialog() {
        this.dialogVisible = true
      }
    },

    computed: {
        ...mapState({
            posts: state => state.post.posts,
            loadingPosts: state => state.post.loadingPosts,
            selectedSort: state => state.post.selectedSort,
            searchQuery: state => state.post.searchQuery,
            page: state => state.post.page,
            limit: state => state.post.limit,
            totalPages: state => state.post.totalPages,
            sortOptions: state => state.post.sortOptions
        }),

        ...mapGetters({
            sortedPost: 'post/sortedPost',
            searchedAndSortedPosts: 'post/searchedAndSortedPosts',
            // test: 'post/test'
        })
    },

    mounted() {
      this.loadPosts()
    //   console.log(this.$refs['observer'], this.$refs.observer);
    //   let options = {
    //     rootMargin: "0px",
    //     threshold: 1.0,
    //   };
    //   let callback = (entries, observer) => {
    //     if(entries[0].isIntersecting && this.page < this.totalPages) {
    //       this.loadAllPosts()
    //     }
    //   }
    //   let observer = new IntersectionObserver(callback, options);
    //   observer.observe(this.$refs['observer'])
    }
  }
</script>

<template>
  <div>
    <div class="" @click="changeTest(5)">DADA</div>
    <div class="" @click="setPage(10)">DADA</div>
    {{ limit }}
    {{ page }}
    <!-- <h1>{{ $store.state.post.limit }}</h1>
    <h1>{{ $store.state.likes }}</h1>
    <h1>{{ $store.state.isAuth ? 'Пользователь авторизован' : 'Вы не авторизованы' }}</h1>
    <h1>{{ $store.getters.doubleLikes }}</h1>
    <button @click="$store.commit('incrementLikes')">Увеличить</button>
    <button @click="$store.commit('dicrementLikes')">Уменьшить</button> -->
    <h1>Страница с постами</h1>
    <div class="search-input">
        <!-- <my-input v-model="searchQuery" placeholder="Поиск..." class="input"></my-input> -->
        <my-input :model-value="searchQuery" @update:model-value="setSearchQuery" placeholder="Поиск..." class="input"></my-input>
    </div>
    <div class="app-btn">
      <my-button @click="showDialog">Создать пост</my-button>
      <my-select :model-value="selectedSort" :options="sortOptions" @update:model-value="setSelectedSort"></my-select>
    </div>
    <!-- <input type="text" v-model.trim="modificatorValue1"> обрезает пробелы до и после значения -->
    <!-- <input type="text" v-model.number="modificatorValue2"> делает из string с числами number -->
    <my-dialog v-model:show="dialogVisible"><post-form @create="createPost"></post-form></my-dialog>
    <post-list :posts="searchedAndSortedPosts" @remove="removePost"></post-list>
    <!-- <my-pages v-model:page="page" @update:page="selectedPage" :totalPages="totalPages"></my-pages> -->
    <div class="observer" ref="observer" style="margin-top: 20px;">Идет загрузка...</div>
    <!-- <div class="observer" v-intersection="loadAllPosts" style="margin-top: 20px;">Идет загрузка...</div> -->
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

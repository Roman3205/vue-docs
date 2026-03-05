import { createRouter, createWebHistory } from 'vue-router'
import MainPage from '../pages/MainPage.vue'
import UserPosts from '../pages/UserPosts.vue'
import PostPage from '../pages/PostPage.vue'
import UserPostsWithVuex from '../pages/UserPostsWithVuex.vue'

let router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: MainPage
        },

        {
            path: '/posts',
            component: UserPosts
        },

        {
            path: '/posts/:id',
            name: 'post',
            component: PostPage
        },

        {
            path: '/posts/vuex',
            component: UserPostsWithVuex
        }
    ]
})

export default router
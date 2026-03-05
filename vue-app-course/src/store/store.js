import { createStore } from 'vuex'
import postModule from './postModule.js'

let store = createStore({
    // state: {
    //     isAuth: false,
    //     likes: 1
    // },

    // getters: {
    //     doubleLikes(state) {
    //         return state.likes * 2
    //     }
    // },

    // mutations: {
    //     incrementLikes(state) {
    //         state.likes++
    //     },
    //     dicrementLikes(state) {
    //         state.likes--
    //     }
    // },

    // actions: {

    // },

    modules: {
        post: postModule
    }
})

export default store
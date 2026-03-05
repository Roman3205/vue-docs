import axios from 'axios'

let postModule = {
    state: () => ({
        posts: [],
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
    }),

    getters: {
        sortedPost(state) {
            return [...state.posts].sort((a,b) => a[state.selectedSort]?.localeCompare(b[state.selectedSort])) 
        },

        test(state) {
            // return [...state.posts].sort((a,b) => a[state.selectedSort]?.localeCompare(b[state.selectedSort])) 
            return state.limit++
        },

        searchedAndSortedPosts(state, getters) {
            return getters.sortedPost.filter((post) => post.title.toLowerCase().includes(state.searchQuery.toLowerCase()))
        }
    },

    mutations: {
        setPosts(state, post) {
            state.posts = post
        },

        setLoading(state, bool) {
            state.loadingPosts = bool
        },

        setPage(state, page) {
            state.page = page
        },

        setSelectedSort(state, selectedSort) {
            state.selectedSort = selectedSort
        },

        setTotalPages(state, totalPages) {
            state.totalPages = totalPages
        },

        setSearchQuery(state, searchQuery) {
            state.searchQuery = searchQuery
        },

        test(state, limit) {
            state.limit = limit
        }
    },

    actions: {
        changeTest({state, commit}) {
            console.log({state, commit});
            commit('test', state.limit *= 2)
        },

        async loadPosts({state, commit}) {
            try {
                commit('setLoading', true)
                setTimeout(async () => {
                    let response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                    params: {
                        _page: state.page,
                        _limit: state.limit
                    }
                    })
                    commit('setTotalPages',  Math.ceil(response.headers['x-total-count'] / state.limit))
                    commit('setPosts', response.data)
                }, 1000)
            } catch (error) {
                console.log(error);
            }
        },

        async loadAllPosts({commit, state}) {
            try {
                commit('setPage', state.page++)
                setTimeout(async () => {
                    let response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                    params: {
                        _page: state.page,
                        _limit: state.limit
                    }
                    })
                    commit('setTotalPages',  Math.ceil(response.headers['x-total-count'] / state.limit))
                    commit('setPosts', [...state.posts, ...response.data])
                }, 1000)
            } catch (error) {
                console.log(error);
            }
        }
    },

    namespaced: true
}

export default postModule
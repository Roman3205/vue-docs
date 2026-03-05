<script>
    export default {
        data() {
            return {
                title: '',
                body: '',
                posts: [],
            }
        },

        methods: {
            createPost() {
                const post = {
                    id: Date.now(),
                    title: this.title,
                    body: this.body
                }
                this.$emit('create', post)
            }
        },

        emits: ['create']
    }
</script>

<template>
    <form @submit.prevent="createPost">
        <h4>Создание поста</h4>
        <my-input v-focus v-model="title"></my-input>
        <my-input v-model="body"></my-input>
        <my-button>Создать</my-button>
    </form>
</template>

<style>
    form {
        display: flex;
        flex-direction: column;
    }
</style>
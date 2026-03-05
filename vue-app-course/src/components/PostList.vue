<script>
    export default {
        props: {
            posts: {
                type: Array,
                required: true
            }
        },
        
        emits: ['remove']
    }
</script>

<template>
    <div v-if="posts.length > 0">
        <h2>Список постов:</h2>
        <TransitionGroup name="postList">
            <div class="posts" v-for="post in posts" :key="post.id">
                {{ post.id }}
                <div><strong>Название:</strong>{{ post.title }}</div>
                <div><strong>Описание:</strong>{{ post.body }}</div>
                <my-button @click="this.$router.push({name: 'post', params: {id: post.id}})">Открыть</my-button>
                <my-button @click="this.$emit('remove', post)">Удалить</my-button>
            </div>
        </TransitionGroup>
    </div>
    <h2 v-if="posts.length == 0">Список постов пуст</h2>
</template>

<style scoped>
    .posts {
        padding: 15px;
        margin-top: 15px;
        border: 3px solid purple;
        display: flex;
        flex-direction: column;
    }

    .postList-enter-active,
    .postList-leave-active {
        transition: all 0.4s ease;
    }
    .postList-enter-from,
    .postList-leave-to {
        opacity: 0;
        transform: translateX(30px);
    }
    .postList-move {
        transition: transform 0.4s ease;
    }
</style>
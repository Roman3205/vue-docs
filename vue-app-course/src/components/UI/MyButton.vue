<template>
    <button class="btn">
        <slot></slot>
    </button>
</template>

<script>
    export default {
        name: 'my-button'
    }
</script>

<style scoped>
    .btn {
        color: teal;
        background: none;
        align-self: flex-end;
        border: 3px solid teal;
        padding: 10px 15px;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
    }
</style>
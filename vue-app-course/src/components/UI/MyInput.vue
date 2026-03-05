<template>
    <input type="text" class="input" placeholder="Название" :value="modelValue" @input="updateInput">
</template>

<script>
    export default {
        name: 'my-input',
        props: {
            modelValue: [String, Number]
        },

        methods: {
            updateInput(event) {
                this.$emit('update:modelValue', event.target.value)
            }
        },

        emits: ['update:model-value']
    }
</script>

<style scoped>
    .input {
        margin-top: 10px;
        border: 3px solid teal;
        padding: 15px 20px;
    }
</style>
<template>
    <select :value="modelValue" @change="changeOptions">
        <option selected value="" disabled>Выберите из списка</option>
        <option v-for="option in options" :key="option.value" :value="option.value">{{ option.name }}</option>
    </select>
</template>

<script>
    export default {
        name: 'my-select',
        props: {
            modelValue: {
                type: String
            },
            options: {
                type: Array,
                default: () => []
            }
        },

        methods: {
            changeOptions(event) {
                this.$emit('update:modelValue', event.target.value)
            }
        },

        emits: ['update:model-value']
    }
</script>

<style scoped>
</style>
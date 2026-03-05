<template>
    <div>
        <button @click="addLikes">КЛИК</button><br>
        <span>Счет: {{ count }}</span><br>
        <span ref="span">Счет2: {{ counter }}</span><br>
        <span>Вычисляемое свойство {{ compute }}</span>
    </div>
</template>

<script>
import { computed, onMounted, reactive, ref, toRefs, watch, watchEffect } from 'vue'

export default {
    setup (props, context) {
        console.log(props, context);
        const state = reactive({
            count: 0,
        })

        // context.emit() и тд

        const counter = ref(0)

        const addLikes = () => {
            state.count++,
            counter.value++
        }

        const compute = computed(() => state.count * 2)

        watchEffect(() => {
            console.log(state.count);
        })

        onMounted(() => {
            counter.value++
        })

        return {
            ...toRefs(state),
            addLikes,
            counter,
            compute
        }
    }
}
</script>

<style lang="scss" scoped>

</style>
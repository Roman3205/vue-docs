<template>
    <div class="div">
        PROPS: {{ ageNumber }}
        COUNTER: {{ counter }}
    </div>
</template>

<script>
    export default {
            // до инициализации экземпляра
        beforeCreate() {
            console.log('beforeCreate');
        },
            // после создания экземпляра, подготовлены вычис. свойства , методы и тд, но $el еще не доступен
        created() {
            console.log('created');
        },
            // непосредственно перед началом монтирования: функция render будет вызываться в первый раз
        beforeMount() {
            console.log('beforeMount');
        },
            // после монтирования экземпляра, где элемент, переданный в app.mount, заменяется вновь созданным this.$el
            // что все дочерние компоненты будут уже примонтированы. Если необходимо дождаться, пока будут отрисованы все дочерние компоненты,
            // то можно воспользоваться vm.$nextTick внутри mounted
        mounted() {
            console.log('mounted');
            // возможность вызвать коллбэк после следующего цикла обновления DOM.
            this.$nextTick(() => {
                console.log('nextTick');
            })
        },
        // в APP VUE
            //  перед обновлением DOM
        // beforeUpdate() {
        //     console.log('beforeUpdate');
        // },
        //     // Вызывается после того, как обновится виртуальный DOM из-за изменений данных
        // updated() {
        //     console.log('updated');
        // },

        // перед размонтированием экземпляра компонента. На этом этапе экземпляр компонента всё ещё полностью работоспособен.
        beforeUnmount() {
            console.log('beforeUnMountc');
        },

        // Вызывается после того, как экземпляр компонента размонтирован. Когда этот хук вызван,
        // все директивы экземпляра компонента уже отвязаны, слушатели событий удалены, дочерние экземпляры размонтированы.
        unmounted() {
            console.log('unmounted');
        },
        name: 'v-props-component',
        props: {
            ageNumber: {
                type: Number,
                default: 0,
                reqeired: true,
                validator: value => {
                    return value >= 0 // проп передался 10, если value >= 11 выведет ошибку о непрохождении проверки 
                }
            }
        },

        data() {
            return {
                counter: 0
            }
        },

        methods: {
            increment() {
                this.counter++
            }
        },

        // expose: ['increment']
    }
</script>

<style lang="scss" scoped>

</style>
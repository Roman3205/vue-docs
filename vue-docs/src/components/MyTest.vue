<template>
    <div>
        <i class="fas fa-check"></i>
        <span class="green"><slot item="item1" test="hello" :common="commonParam" :one="1"></slot></span> <!--передавать строки item="eqeqeq" переменные data - :com="param" числа :one="1"-->
    </div>
</template>

<script>
    export default {
        name: 'my-test',
        data() {
            return {
                commonParam: 'testing-get'
            }
        },

        inject: ['provideTest', 'yes', 'paramDate'],
        created() {console.log(this.provideTest, this.yes, this.paramDate);}
    }
</script>

<style lang="scss" scoped>

</style>
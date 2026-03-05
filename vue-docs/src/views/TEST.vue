<template>
    <div>
        {{ isPublished }}
        {{ fullName = 'John Doe' }}
        {{ this.firstName }} {{ this.lastName }}
        СЧЕТ: {{ testComp = 20 }} {{ this.namee }}

    </div>
    <div v-for="(value, property, index) in myObject">
        {{ index }}. {{ property }} : {{ value }}
    </div>
</template>

<script>
import { ref } from 'vue'
const myVariable = ref('значение');

// Получаем значение переменной
console.log(myVariable)
console.log(myVariable.value)

    export default {
        data() {
            return {
                author: {
                    name: 'John Doe',
                    books: [
                    'Vue 2 - Advanced Guide',
                    'Vue 3 - Basic Guide',
                    'Vue 4 - The Mystery'
                    ]
                },
                myObject: {
                    title: 'How to do lists in Vue',
                    author: 'Jane Doe',
                    publishedAt: '2016-04-10'
                }
            }
        },

        computed: {
            isPublished() {
                return this.author.books.length >= 1 ? 'да' : 'нет'
            },

            fullName: {
                // геттер (для получения значения)
                get() {
                    return this.firstName + ' ' + this.lastName
                },
                // сеттер (при присвоении нового значения)
                set(newValue) {
                    const names = newValue.split(' ')
                    console.log(names);
                    this.firstName = names[1]
                    this.lastName = names[names.length - 1]
                }
            },

            testComp: {
                get() {
                    return this.namee
                },

                set(val) {
                    let count = 5 * 10 + val
                    this.namee = (count / 2)
                }
            },

            test: {
                get() {
                    return 111
                }
            }
        }
    }
</script>

<style scoped>

</style>
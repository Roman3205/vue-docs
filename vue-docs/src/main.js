import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import component1 from '@/components/MyButton.vue'
import component2 from '@/components/MyTest.vue'


import {createI18n, useI18n} from 'vue-i18n'
import { languages } from './i18n'
import { defaultLocale } from './i18n'

const messages = Object.assign(languages)
const i18n = createI18n({
  legacy: false,
  locale: defaultLocale,
  fallbackLocale: 'en',
  messages
})


// ошибка в локализации
const app = createApp(App)
//   setup() {
//     const { t } = useI18n();
//     return { t };
//   }
// });

//
console.log(app.config);
app.config.globalProperties.foo = 'bar'
app.config.globalProperties.$http = () => {'http'}
console.log(app.config.globalProperties);

app.config.optionMergeStrategies.hello = (parent, child) => {
  return console.log(`Привет, ${child}`);
}
app.config.compilerOptions.whitespace = 'preserve' // удаляет/сокращает пробельные символы между элементами шаблона

app.config.performance = true // true включит в инструментах разработчика браузера отслеживание производительности во время инициализации, компиляции, 
app.config.compilerOptions.isCustomElement = (tag) => tag.startsWith('ion-') // метод распознавания пользовательских элементов, определённых вне Vue
app.config.compilerOptions.delimiters = ['${', '}'] // Устанавливает разделители, используемые для интерполяции в шаблоне.
app.config.compilerOptions.comments = true //true заставит Vue сохранять комментарии даже в production. 

app.component('my-button', component1)
app.component('my-test', component2)

// app.mixin() глобальная примесь (лучше не использовать)

// директивы / хэш директив
app.directive('focus', {
  // Когда привязанный элемент будет примонтирован в DOM...
  mounted(el) {
    // Переключаем фокус на элемент
    el.focus()
  }
})

// Если нужно применить пользовательскую логику при слиянии, то потребуется переопределить функцию app.config.optionMergeStrategies
// app.config.optionMergeStrategies.customOption = (toVal, fromVal) => {
  // возвращаем значение после слияния
//}

app.component('date-picker', {
// позволяет отключить добавление и присваивания классов и тд в элементе  inheritAttrs: false,
  created() {
    console.log(this.$attrs['data-status']) // { onChange: () => {}  }
  },
    template: `
      <div class="date-picker">
        <input type="datetime-local" :="$attrs" />
      </div>
    `
  })

  // также можно teleport в классы в ид #app .wrapper
  app.component('modal-button', {
    template: `
      <button @click="modalOpen = true">
          Open full screen modal! (With teleport!)
      </button>
  
      <teleport to="body">
        <div v-if="modalOpen" class="modal">
          <div>
            I'm a teleported modal! 
            (My parent is "body")
            <button @click="modalOpen = false">
              Close
            </button>
          </div>
        </div>
      </teleport>
    `,
    data() {
      return { 
        modalOpen: false
      }
    }
  })

app.component('my-special-transition', {
  template: '\
    <transition\
      name="very-special-transition"\
      mode="out-in"\
    >\
      <slot></slot>\
    </transition>\
  ',
})
// создание виртуальной ноды - обьект с инфо
// app.component('my-title', {
//   render() {
//     return h('h1', {}, 'Какой-то заголовок')
//   }
// })
// :="$attrs" позволяет присваивать классы и тд заданные в элементе  <date-picker></date-picker>
app.use(router)
app.use(i18n)
// use - Установка плагина Vue.js

app.mount('#app')

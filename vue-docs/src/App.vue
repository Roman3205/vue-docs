<!--VUE ИСПОЛЬЗУЕТ SFC - ОДНОФАЙЛОВЫЕ КОМПОНЕНТЫ - ФОРМАТ ФАЙЛА, ПОЗВОЛЯЮЩИЙ СОБРАТЬ В СЕБЕ ЛОГИКУ, ШАБЛОН И СТИЛИЗАЦИЮ К ШАБЛОНУ-->

<!--В современной разработке UI обычно вместо разделения кодовой базы на три огромных слоя,
   что тесно переплетаются друг с другом, имеет больше смысла разделять их на слабо связанные
   компоненты и компоновать уже их. Внутри компонента, его шаблон, логика и стили неразрывно связаны между собой,
   что позволяет сделать компонент более цельным и удобным в поддержке.-->

<script>
// const dinner = {
//   meal: 'tacos'
// }

// const handler = {
//   get(target, property, receiver) {
//     track(target, property)
//     return Reflect.get(...arguments)
//   },
//   set(target, property, value, receiver) {
//     trigger(target, property)
//     return Reflect.set(...arguments)
//   }
// }

// const proxy = new Proxy(dinner, handler)
// console.log(proxy.meal)

// в composition api вместо props и emits используется defineProps({}) defineEmits([])

// пример реактивности
const proxy = reactive({
  val1: 2,
  val2: 3,
});
let copy = readonly(proxy);

console.log(proxy.val1 + proxy.val2);

// copy.val1 = 10 // Set operation on key "val1" failed: target is readonly.

console.log(proxy.val1 + proxy.val2);
// или так
let val1 = ref(50);
let val2 = ref(20);
console.log(val1.value + val2.value);
val1.value = 10;
console.log(val1.value + val2.value);

import { RouterView } from "vue-router";
import myMixin from "@/mixins/mixin.js";
import {
  reactive,
  useCssModule,
  toRef,
  useAttrs,
  useSlots,
  toRaw,
  shallowReactive,
  readonly,
  ref,
  watchEffect,
  defineComponent,
  defineAsyncComponent,
  defineCustomElement,
  isReactive,
  isReadonly,
  isProxy,
} from "vue";
import { useI18n } from "vue-i18n";
import VPropsComponent from "./components/VPropsComponent.vue";
export default {
  install(app) {
    const version = Number(app.version.split(".")[0]);

    if (version < 4) {
      console.log("VUE 3");
    }
  },
  // Метод getCurrentInstance позволяет получить доступ к внутреннему экземпляру компонента.
  // в composition api все такие же life cycle hooks как и в options только нет created и boforeCreate, а остальные начинаются с on...

  setup() {
    // useCssModule('nameMod')
    const slots = useSlots(); //слоты
    const attrs = useAttrs(); //attrs
    console.log(slots, attrs);

    const count = ref(0);
    watchEffect(() => {
      console.log(count.value);
    });
    const { t, locale } = useI18n({ useScope: "global" });
    const switchLang = () => {
      locale.value === "en" ? locale.value === "ru" : (locale.value = "ru");
      console.log(locale.value);
    };

    const foo = { foo: "bar" }; // markRaw({foo: 'bar'}) делает сразу обьект, без прокси
    const reactiveFoo = reactive(foo); // shallowReactive() В отличие от reactive(), любое свойство, использующее ref, не будет автоматически разворачиваться прокси
    // isProxy - Проверяет, является ли объект прокси
    // isReadonly isReactive - только чтение и реактивный
    console.log(
      isReactive(reactiveFoo),
      isReadonly(reactiveFoo),
      isProxy(reactiveFoo)
    );
    // toRaw - в обычный обьект из прокси обьекта
    console.log(reactiveFoo, foo);
    console.log(toRaw(reactiveFoo) === foo);

    const state = reactive({
      foo: 1,
      bar: 2,
    });

    const fooRef = toRef(state, "foo");

    fooRef.value++;
    console.log(state.foo);

    return {
      count,

      // вложенные
      nested: {
        count,
        switchLang,
      },
    };
  },
  // install: (app, options) => {
  //   app.config.globalProperties.$translate = key => {
  //     return key.split('.').reduce((o, i) => {
  //       if (o) return o[i]
  //     }, options)
  //   }
  // },
  mixins: [myMixin],
  directives: {
    focus1: {
      // определение директивы
      created(el) {
        el.value = 1;
      },
      beforeMount(el) {
        el.setAttribute("before", "mount");
      },

      mounted(el) {
        el.focus();
        console.log(el);
      },

      // beforeUpdate(el) {
      //   console.log(el);
      // }
      // updated(el) {
      //   console.log(el);
      // }
    },

    pin: {
      mounted(el, binding) {
        console.log(binding.arg);
        let paddingCustom = `padding${binding.arg}`; // шаблонная строка
        console.log(paddingCustom);
        el.style[paddingCustom] = binding.value + "px";
      },
    },

    // сокращенная запись директивы
    demo(el, binding) {
      console.log(el, binding.value);
    },
  },

  // директива при использовании на компоненте будет всегда применяться к корневому элементу компонента, как в случае передачи обычных атрибутов. и можно регулировать приминение с помощью :="$attrs"
  data() {
    return {
      h: "hhh",
      test: "test-text",
      number: 1,
      rawHtml: '<span style="color: red">This should be red.</span>',
      atribute: "class",
      model: "",
      model2: "",
      // можно с '' и без
      classObject: {
        active: true,
        "text-danger": true,
      },
      awesome: false,
      testSelect: "",
      type: "",
      numm: 1,
      checked: true,
      toggle: "",
      checkedNames: [],
      age: "",
      trimm: "",
      todo: "my-test",
      show: true,
      view: "v-a",
      items: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      direction: "Top",
      vtext: "v-text",
      viewww: "v-c",
      color: "red",
    };
  },
  // расширять другой, наследуя его опции data
  extends: VPropsComponent,

  mounted() {
    this.focusInput();
    this.$watch(
      "number",
      () => console.log("Number изменился"),
      { immediate: true },
      { flush: "sync" }
    ); // watch на изменения number + immediate предварительная загрузка
    console.log(
      this.$options,
      this.$data,
      this.$props,
      this.$parent,
      this.$root,
      this.$slots,
      this.$attrs,
      this.$refs,
      this.$el
    );
    // 'ДАТА СВОЙСТВА:' - this.$data
    // 'ВХОДНЫЕ ПАРАМЕТРЫ:' - this.$props
    // 'Корневой элемент DOM, которым управляет экземпляр компонента:' - this.$el
    // 'Опции инициализации, используемые для текущего экземпляра компонента:' - this.$options
    // 'Родительский экземпляр, если таковой имеется:' - this.$parent
    // 'Используется для программного доступа к содержимому, распределяемому с помощью слотов:' - this.$slots
    // 'Объект из DOM-элементов и экземпляров компонентов, зарегистрированных с помощью атрибутов ref:' - this.$refs
    // 'Содержит привязки атрибутов и события в родительском компоненте, которые не были распознаны (и исключены)'
    // 'как входные параметры компонента или пользовательские события:' - this.$attrs
    console.log(this.$refs.input);
    console.log(this.$refs["button-sub"]);
    // console.log(this.$refs['button-sub'].textContent);
    console.log(this.$root);
  },

  provide() {
    return {
      paramDate: this.checkedNames,
      provideTest: "priovidee",
      yes: "yes",
    };
  },
  //Привязки provide и inject НЕ ЯВЛЯЮТСЯ РЕАКТИВНЫМИ.
  // обьект provide не работает с data-переменными
  // provide: {
  //   provideTest: 'priovidee',
  //   yes: 'yes'
  // },

  created() {
    this.debouncedClick = _.debounce(this.click, 700);
    console.log(this.$attrs);
  },

  unmounted() {
    this.debouncedClick.cancel();
  },

  methods: {
    focusInput() {
      // this.$refs.input.focus() фокус либо так, либо через директивы
    },

    click() {
      console.log(this.model2);
    },

    one(e) {
      console.log(e.target);
    },

    num() {
      this.numm++;
    },

    two(e) {
      console.log(e.target.tagName);
    },

    onScroll() {
      this.numm += 1000;
    },

    shuffle() {
      this.items = _.shuffle(this.items);
    },

    add() {
      this.items.push(this.items.length + 1);
    },

    remove() {
      this.items.splice(Number(this.items.length - 1), 1);
    },
  },

  components: {
    RouterView,
    "v-a": {
      name: "v-a",
      template: "<div>Компонент А</div>",
    },
    "v-b": {
      name: "v-b",
      template: "<div>Компонент B</div>",
    },
    "v-c": {
      name: "v-c",
      template: '<div>Компонент C <input type="text"/></div>',
    },
    "v-d": {
      name: "v-d",
      template: "<div>Компонент D</div>",
    },
    VPropsComponent,
  },

  watch: {
    model(current, prev) {
      console.log(current, prev);
    },
  },
  //  перед обновлением DOM, любые изменения например нажатие кнопок и перерисовка дата свойств из-за этого
  beforeUpdate() {
    console.log("beforeUpdate");
  },
  // Вызывается после того, как обновится виртуальный DOM из-за изменений данных
  updated() {
    console.log("updated");
  },
  //Вызывается при деактивации компонента внутри <keep-alive>.
  activated() {
    console.log("activated");
  },
  // Вызывается после деактивации компонента внутри <keep-alive>.
  deactivated() {
    console.log("deactivated");
  },

  // Вызывается, когда фиксируется ошибка из любого дочернего компонента.
  errorCaptured(error, element, string) {
    console.log(error, element, string);
  },

  // какая операция была отслежена в компоненте, а также целевой объект и ключ этой операции, все v-model и тд
  renderTracked({ key, target, type }) {
    console.log({ key, target, type });
  },

  //Вызывается при срабатывании перерисовки виртуального DOM сообщает, какая операция вызвала перерисовку,
  // а также целевой объект и ключ этой операции
  renderTriggered({ key, target, type }) {
    console.log({ key, target, type });
  },
  computed: {
    isRouter() {
      return this.$route.name === "comp";
    },
  },
};
// defineComponent - возвращаемое значение имеет синтетический тип конструктора для создаваемых render-функций
// defineAsyncComponent - асинхронный компонент, будет загружен только при необходимости
const MyComponent = defineCustomElement({
  data() {
    return { count: 1 };
  },
  methods: {
    increment() {
      this.count++;
    },
  },
});
console.log(MyComponent);
</script>

<template>
  <router-view></router-view>
</template>

<style scoped module>
[v-cloak] {
  display: none;
}
/* global применяется ко всем элементам dom с данным классом, игнорируя scoped*/
:global(.div) {
  border: 2px solid black;
}
span[data-mod="module"] {
  font-size: 30px;
}
.tab1 {
  font-style: italic;
  color: v-bind(color); /* динамические классы от дата свойств */
}
.tab2 {
  border: 5px solid greenyellow;
}
.tab3 {
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
}

/* .fade-enter-active, .fade-leave-active {
  transition: opacity .5s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
} */
.fade-enter-from {
  transform: translateX(50px);
  transition: 4s;
}
.fade-enter-active {
  color: aqua;
  /* transition: 5s; */
}

.fade-enter-to {
  color: yellow;
  transition: 5s;
}

.fade-leave-active {
  color: blue;
  /* transition: 5s; */
}

.fade-leave-from,
.fade-leave-to {
  color: purple;
  /* transition: 5s; */
}

.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}

.flip-list-move {
  transition: transform 0.8s ease;
}

.flip-list-enter-from,
.flip-list-enter-active {
  transition: 0.5s ease-out;
  opacity: 0;
}

.flip-list-enter-to {
  opacity: 1;
  transition: opacity 0.8s ease-out;
}

.flip-list-leave-from,
.flip-list-leave-active {
  opacity: 1;
  transition: opacity 0.6s ease-in;
}

.flip-list-leave-to {
  opacity: 0;
  transition: opacity 0.6s ease-in;
}

@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    transform: scale(1);
  }
}
.component-fade-enter-active,
.component-fade-leave-active {
  transition: opacity 0.3s ease;
}

.component-fade-enter-from,
.component-fade-leave-to {
  opacity: 0;
}

.modal {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.modal div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: white;
  width: 300px;
  height: 300px;
  padding: 5px;
}
</style>

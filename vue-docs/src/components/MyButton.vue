<template>
    <!-- <button type="submit">
    <slot>Отправить</slot> по умолчанию не пустая--> <!--если slot убрать то экзепмляр компонента не будет изменять вписанное значение
    </button> -->
    <div class="container">
    <header>
        <slot name="header" once="1"></slot>
    </header>
    <main>
        <slot></slot> <!--не обьявленный слот будет брать имя default-->
    </main>
    <footer>
        <slot name="footer"></slot>
    </footer>
</div>
</template>
<!--slot служит в качестве точки распространения контента в шаблонах компонента-->
<script>
    export default {
        name: 'my-button'
    }
</script>

<style scoped>
button[type='submit'] {
    width: 100px;
    height: 50px;
    background-color: red;
}
</style>
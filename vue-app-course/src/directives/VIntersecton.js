export default {
    mounted(el, binding) {
        console.log(el, binding);
        let options = {
            rootMargin: "0px",
            threshold: 1.0,
        }
        setTimeout(() => {
            let callback = (entries, observer) => {
                if(entries[0].isIntersecting) {
                    binding.value()
                }
            }
            let observer = new IntersectionObserver(callback, options);
            observer.observe(el)
        }, 1800)
    },

    name: 'intersection'
}
// export default {
//     mounted(el) {
//         el.addEventListener('mouseenter', () => {
//             el.style.color = 'brown'
//         })
        
//         el.addEventListener('mouseleave', () => {
//             el.style.color = 'darkgreen'
//         })
//     },

//     name: 'intersection'
// }

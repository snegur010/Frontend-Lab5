const { createApp } = Vue

createApp({
    data() {
        return {
            counter: 0
        }
    },
    methods: {
        increment() {
            this.counter++
        }
    }
}).mount('#app')

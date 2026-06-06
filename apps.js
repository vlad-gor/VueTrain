const App1 = {
    data() {
        return {
            header: "Упражение 1. Интерполяция",
            counter: 0
        }
    }
}

const App2 = {
    data() {
        return {
            header: "Упражение 2. Добавление событий v-on",
            counter: 1
        }
    }
}

const App3 = {
    data() {
        return {
            header: "Упражение 3.Привязка атрибутов v-bind",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку"
        }
    }
}

const App4 = {
    data() {
        return {
            header: "Упражение 4. Двустороннее связывание event.target.value",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: ""
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        }
    }
}

const App5 = {
    data() {
        return {
            header: "Упражение 5. Вывод списка с помощью v-for",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1', 'Заметка 2', 'Заметка 3']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        }
    }
}

const App6 = {
    data() {
        return {
            header: "Упражение 6. Добавление новой заметки в массив",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        },
        addNote() {
            this.notes.push(this.inputValue)
        }
    }
}

const App7 = {
    data() {
        return {
            header: "Упражение 7. Добавление кнопки удаления заметки",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        },
        addNote() {
            this.notes.push(this.inputValue)
        },
        deleteNote(index) {
            this.notes.splice(index, 1)
        }
    }
}

const App8 = {
    data() {
        return {
            header: "Упражение 8. Условный рендеринг с v-if",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        },
        addNote() {
            this.notes.push(this.inputValue)
        },
        deleteNote(index) {
            this.notes.splice(index, 1)
        }
    }
}

const App9 = {
    data() {
        return {
            header: "Упражение 9. Работа с ярлыками и computed",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1']
        }
    },
    methods: {
        inputChangeHandler(event) {
            this.inputValue = event.target.value
        },
        addNote() {
            this.notes.push(this.inputValue)
        },
        deleteNote(index) {
            this.notes.splice(index, 1)
        }
    },
    computed: {
        notesCount() {
            return this.notes.length
        }
    }
}

const App10 = {
    data() {
        return {
            header: "Упражение 10. Связывание с v-model и watch",
            counter: 1,
            title: "Список заметок",
            placeholderString: "Введите заметку",
            inputValue: "",
            notes: ['Заметка 1']
        }
    },
    methods: {
        addNote() {
            this.notes.push(this.inputValue)
        },
        deleteNote(index) {
            this.notes.splice(index, 1)
        }
    },
    computed: {
        notesCount() {
            return this.notes.length
        }
    },
    watch: {
        inputValue(value) {
            if (value.length > 20) {
                this.inputValue = ''
            }
        }
    }
}

Vue.createApp(App1).mount('#App1')
Vue.createApp(App2).mount('#App2')
Vue.createApp(App3).mount('#App3')
Vue.createApp(App4).mount('#App4')
Vue.createApp(App5).mount('#App5')
Vue.createApp(App6).mount('#App6')
Vue.createApp(App7).mount('#App7')
Vue.createApp(App8).mount('#App8')
Vue.createApp(App9).mount('#App9')
Vue.createApp(App10).mount('#App10')
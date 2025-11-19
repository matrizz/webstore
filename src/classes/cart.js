import Database from "./Database.js"

export default class Cart extends Database {
    #items = []
    #total = 0

    constructor(items) {
        super()

        this.#items = items || []
        this.readSync()
        this.sync()
    }

    add(item) {
        this.#items.push(item)
        this.#total += item.price
        this.sync()
    }

    clear() {
        this.readSync()
        localStorage.clear()
    }

    find(id) {
        this.readSync()
        return this.#items.find(item => item.id === id)
    }

    readSync() {
        this.#items = JSON.parse(localStorage.getItem('cart')) || []
        this.#total = parseFloat(localStorage.getItem('cartTotal')??0)
        this.sync()
    }

    sync() {
        localStorage.setItem('cart', JSON.stringify(this.#items))
        localStorage.setItem('cartTotal', this.#total??0)
    }

    get items() {
        return this.#items
    }

    get total() {
        return this.#total
    }
}

export const cart = new Cart()
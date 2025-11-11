export default class Cart {
    items = []
    total = 0

    constructor(items) {
        this.items = items || []
        this.sync()
    }

    add = (item) => {
        this.items.push(item)
        this.total += item.price
        this.sync()
    }

    clear = () => {
        this.items = []
        this.total = 0
        this.sync()
    }

    sync() {
        localStorage.setItem('cart', JSON.stringify(this.items))
        localStorage.setItem('cartTotal', this.total)
    }
}

export const cart = new Cart()
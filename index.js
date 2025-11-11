import dataset from "./dataset.js"
import { Card } from "./components/card.js"
import { cart } from "./src/classes/cart.js"


const mainItems = document.getElementById('main-items')
const cartItemsDiv = document.getElementById('cart-items')

mainItems.innerHTML = dataset.map((item, index) => Card(item.cat, item.name, item.img, item.features, item.description, item.price, index, addToCard)).join('')

cart.items.forEach((item, index) => {
    cartItemsDiv.innerHTML += `<p class="p-2 text-white text-sm">${item.name} - R$ ${item.price}</p>`
})

cartItemsDiv.innerHTML += `<br/><br/>`

cartItemsDiv.innerHTML += `<p class="py-1 text-white font-bold text-md">Quantidade de itens: ${cart.items.length}</p>`
cartItemsDiv.innerHTML += `<p class="py-1 text-white font-bold text-xl">Total: R$ ${cart.total}</p>`

function addToCard(id) {
    const item = dataset[id]
    cart.add(item)
}

export { addToCard }
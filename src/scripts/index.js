import dataset from "../../dataset/index.js"
import { Card } from '../../components/index.js'
import { cart } from "../classes/Cart.js"


const mainItems = document.getElementById('main-items')
const cartItemsDiv = document.getElementById('cart-items')

if (!!mainItems || !!cartItemsDiv) {

    mainItems.innerHTML = dataset.map((item, index) => Card(item.cat, item.name, item.img, item.features, item.description, item.price, index, addToCart)).join('')

    cart.items.forEach(item => {
        cartItemsDiv.innerHTML += `<p class="p-2 text-white text-sm">${item.name} - R$ ${item.price}</p>`
    })

    cartItemsDiv.innerHTML += `<br/><br/>`

    cartItemsDiv.innerHTML += `<p class="py-1 text-white font-bold text-md">Quantidade de itens: ${cart.items.length}</p>`
    cartItemsDiv.innerHTML += `<p class="py-1 text-white font-bold text-xl">Total: R$ ${cart.total}</p>`
}

function addToCart(id) {
    const item = dataset[id]

    item.id = id
    const itemInCart = cart.find(id)

    if (!itemInCart) {
        cart.add(item)
        alert('Item adicionado ao carrinho')
    }
    else alert('Item ja adicionado ao carrinho')

}

export { addToCart }
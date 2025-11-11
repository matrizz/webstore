import dataset from "../dataset.js"
import { cart } from "../src/classes/cart.js"

export const Card = (cat, name, img, features, description, price, id, addTo) => {
    return `
        <article class="bg-gray-100 rounded-lg overflow-hidden flex flex-col shadow-sm border hover:shadow-md transition-shadow">
            <div
                class="flex-grow bg-white object-contain flex justify-center items-center h-36">
                <img class="h-full"
                src="${img}"
                alt="${name}">
            </div>
            <div class="px-4 py-4 flex flex-col justify-between flex-grow">
                <div>
                <div
                    class="text-blue-600 uppercase text-xs font-bold mb-1">${cat}</div>
                <h3 class="font-bold text-lg leading-tight mb-1">${name}</h3>
                <p class="text-gray-700 text-sm mb-3">${description}</p>
                <ul
                    class="text-gray-600 text-xs mb-3 list-disc list-inside space-y-0.5">
                    ${features.map(feature => { return '<li>' + feature + '</li>' })}
                </ul>
                </div>
                <hr class="border-gray-300 mb-3" />
                <div class="flex items-center justify-between">
                <div>
                    <p class="text-xs text-gray-600">Preço</p>
                    <p class="font-extrabold text-xl">R$ ${price}</p>
                </div>
                <button
                    data-id="${id}"
                    onclick="${addTo(id)}"
                    class="bg-blue-600 text-white rounded p-2 hover:bg-blue-700 transition">
                    <i class="fa-solid fa-cart-shopping"></i>
                </button>
                <button
                    data-id="${id}"
                    onclick="window.location.href = '/detalhes.html?id=${id}'"
                    class="bg-blue-600 text-white rounded p-2 hover:bg-blue-700 transition">
                    detalhes
                </button>
                </div>
            </div>
        </article>
    `
}   
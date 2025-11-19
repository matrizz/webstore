export const Details = (cat, name, img, features, description, price, id) => {
    return `
            <div id class="bg-gray-100 w-2/3 rounded-lg overflow-hidden flex flex-col border shadow-md transition-shadow">
                <div class="flex-grow bg-white object-cover flex justify-center items-center h-56">
                    <img class="h-full" src="${img}" alt="${name}" />
                </div>

                <div class="px-4 py-4 flex flex-col justify-between flex-grow">
                    <div>
                        <div class="text-blue-600 uppercase text-xs font-bold mb-1">${cat}</div>

                        <h3 class="font-bold text-lg leading-tight mb-1">${name}</h3>

                        <p class="text-gray-700 text-sm mb-3">${description}</p>

                        <ul class="text-gray-600 text-xs mb-3 list-disc list-inside space-y-0.5">
                            ${features.map(feature => {
                                return '<li>' + feature + '</li>'
                            })}
                        </ul>
                    </div>

                    <hr class="border-gray-300 mb-3" />

                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-xs text-gray-600">Preço</p>
                            <p class="font-extrabold text-xl">R$ ${price}</p>
                        </div>
                        <div class="flex gap-3">
                            <button
                                data-id="${id}"
                                id="add_to_cart"
                                class="bg-blue-600 text-white flex items-center justify-center gap-2 rounded px-3 hover:bg-blue-700 transition">
                                <i class="fa-solid fa-cart-shopping"></i>
                                Adicionar ao carrinho
                            </button>
                            <button
                                data-id="${id}"
                                class="bg-blue-600 text-white rounded px-4 p-2 hover:bg-blue-700 transition">
                                Comprar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bg-gray-100 w-2/3 rounded-lg overflow-hidden flex flex-col border shadow-md transition-shadow">
                <h2 class="p-4 text-xl text-gray-800 font-bold">Detalhes</h2>

                <div class="p-4 space-y-3 font-semibold text-gray-600">
                    <p>${name}</p>
                    <p>${description}</p>
                </div>
            </div>
    `
}   
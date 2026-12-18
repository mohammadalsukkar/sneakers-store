const decrement = document.querySelector(".dec")
const increment = document.querySelector(".inc")
const itemsNumber = document.querySelector(".items-number")
const addToCart = document.querySelector(".add-to-cart")

let quantity = 0

increment.addEventListener('click', function() {
    quantity++

    if (quantity > 0) {
        decrement.disabled = false
        addToCart.disabled = false
    }

    itemsNumber.innerHTML = quantity
})

decrement.addEventListener('click', function() {
    quantity--

    if (quantity === 0) {
        decrement.disabled = true
        addToCart.disabled = true
    }

    itemsNumber.innerHTML = quantity
})



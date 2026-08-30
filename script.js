/* =========================
   CART DATA
========================= */

let cart = [];



/* =========================
   ELEMENTS
========================= */

const cartButton =
    document.getElementById("cartButton");

const closeCart =
    document.getElementById("closeCart");

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const noResults =
    document.getElementById("noResults");



/* =========================
   OPEN CART
========================= */

cartButton.addEventListener(
    "click",
    openCart
);


function openCart() {

    cartSidebar.classList.add("active");

    cartOverlay.classList.add("active");

}



/* =========================
   CLOSE CART
========================= */

closeCart.addEventListener(
    "click",
    closeCartSidebar
);


cartOverlay.addEventListener(
    "click",
    closeCartSidebar
);


function closeCartSidebar() {

    cartSidebar.classList.remove("active");

    cartOverlay.classList.remove("active");

}



/* =========================
   ADD PRODUCTS TO CART
========================= */

const addButtons =
    document.querySelectorAll(".add-cart");


addButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const name =
                button.dataset.name;

            const price =
                Number(button.dataset.price);


            const existingProduct =
                cart.find(
                    item => item.name === name
                );


            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({

                    name: name,

                    price: price,

                    quantity: 1

                });

            }


            updateCart();

            openCart();

        }
    );

});



/* =========================
   UPDATE CART
========================= */

function updateCart() {

    cartItems.innerHTML = "";


    let total = 0;

    let quantity = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>Your cart is empty</h3>

                <p>
                    Add something you love.
                </p>

            </div>

        `;

    }


    cart.forEach(
        (item, index) => {


            total +=
                item.price *
                item.quantity;


            quantity +=
                item.quantity;


            const cartItem =
                document.createElement("div");


            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div>

                    <h4>
                        ${item.name}
                    </h4>

                    <p class="cart-item-price">
                        $${item.price.toFixed(2)}
                    </p>


                    <div class="quantity-controls">

                        <button
                            onclick="changeQuantity(${index}, -1)">
                            −
                        </button>


                        <strong>
                            ${item.quantity}
                        </strong>


                        <button
                            onclick="changeQuantity(${index}, 1)">
                            +
                        </button>

                    </div>


                    <button
                        class="remove-item"
                        onclick="removeItem(${index})">

                        Remove

                    </button>

                </div>


                <strong>
                    $${(
                        item.price *
                        item.quantity
                    ).toFixed(2)}
                </strong>

            `;


            cartItems.appendChild(
                cartItem
            );

        }
    );


    cartCount.textContent =
        quantity;


    cartTotal.textContent =
        total.toFixed(2);

}



/* =========================
   CHANGE QUANTITY
========================= */

function changeQuantity(
    index,
    amount
) {

    cart[index].quantity += amount;


    if (
        cart[index].quantity <= 0
    ) {

        cart.splice(index, 1);

    }


    updateCart();

}



/* =========================
   REMOVE ITEM
========================= */

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}



/* =========================
   SEARCH
========================= */

searchInput.addEventListener(
    "input",
    filterProducts
);


categoryFilter.addEventListener(
    "change",
    filterProducts
);


function filterProducts() {

    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const category =
        categoryFilter.value;


    const products =
        document.querySelectorAll(
            ".product-card"
        );


    let visible =
        0;


    products.forEach(product => {

        const name =
            product.dataset.name
                .toLowerCase();


        const productCategory =
            product.dataset.category;


        const matchesSearch =
            name.includes(search);


        const matchesCategory =
            category === "all" ||
            productCategory === category;


        if (
            matchesSearch &&
            matchesCategory
        ) {

            product.style.display =
                "block";

            visible++;

        } else {

            product.style.display =
                "none";

        }

    });


    if (visible === 0) {

        noResults.style.display =
            "block";

    } else {

        noResults.style.display =
            "none";

    }

}



/* =========================
   WISHLIST
========================= */

const wishlistButtons =
    document.querySelectorAll(
        ".wishlist"
    );


wishlistButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            button.classList.toggle(
                "active"
            );


            if (
                button.classList.contains(
                    "active"
                )
            ) {

                button.textContent =
                    "♥";

            } else {

                button.textContent =
                    "♡";

            }

        }
    );

});



/* =========================
   HEADER WISHLIST
========================= */

const wishlistHeader =
    document.getElementById(
        "wishlistHeader"
    );


wishlistHeader.addEventListener(
    "click",
    () => {

        const firstWishlist =
            document.querySelector(
                ".wishlist"
            );


        if (firstWishlist) {

            firstWishlist.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    }
);



/* =========================
   CHECKOUT
========================= */

const checkoutButton =
    document.getElementById(
        "checkoutButton"
    );


checkoutButton.addEventListener(
    "click",
    () => {


        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        alert(
            "Checkout demo successful! Your order is ready."
        );

    }
);



/* =========================
   NEWSLETTER
========================= */

const newsletterForm =
    document.getElementById(
        "newsletterForm"
    );


newsletterForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const email =
            document.getElementById(
                "emailInput"
            ).value;


        alert(
            "Thanks! " +
            email +
            " has been subscribed."
        );


        newsletterForm.reset();

    }
);



/* =========================
   INITIAL CART
========================= */

updateCart();
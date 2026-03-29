//  CART STORAGE USING LOCAL STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

//  EVENT LISTENER FOR ALL ADD TO CART BUTTONS
document.querySelectorAll(".addBtn").forEach(btn => {
    btn.addEventListener("click", function () {

        //  GET DATA FROM BUTTON
        let name = this.dataset.name;
        let price = parseFloat(this.dataset.price);

        // IA#2 CALL FUNCTION
        addToCart(name, price);
    });
});

//  FUNCTION TO ADD ITEM TO CART
function addToCart(name, price) {

    let item = {
        name: name,
        price: price
    };

    cart.push(item);

    //  SAVE CART TO LOCAL STORAGE
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}

//  FUNCTION TO DISPLAY CART ITEMS
function displayCart() {

    let container = document.getElementById("cartItems");

    let total = 0;

    container.innerHTML = "";

    //  LOOP THROUGH CART ITEMS
    cart.forEach(item => {

        total += item.price;

        //  DISPLAY ITEMS IN JMD
        container.innerHTML += `<p>${item.name} - J$${item.price}</p>`;
    });

    //  TAX CALCULATION (15%)
    let tax = total * 0.15;

    let finalTotal = total + tax;

    //  DISPLAY FINAL TOTAL WITH TAX
    document.getElementById("total").innerText = "J$" + finalTotal;
}

//  CLEAR CART FUNCTION
function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}

//  LOGIN VALIDATION
function validateLogin() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("All fields required!");
        return false;
    }
    return true;
}

//  REGISTER VALIDATION
function validateRegister() {
    let email = document.getElementById("email").value;

    if (!email.includes("@")) {
        alert("Invalid email!");
        return false;
    }
    return true;
}
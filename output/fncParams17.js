"use strict";
function totalPrice(item, price, text) {
    if (text) {
        console.log(text + price * item);
    }
    else {
        console.log(price * item);
    }
}
totalPrice(50, 454, "Total Price is ");
totalPrice(45, 545);

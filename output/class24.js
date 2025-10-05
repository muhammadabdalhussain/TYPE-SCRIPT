"use strict";
class Product {
    name;
    price;
    pId;
    isOrdered = false;
    inCart = false;
    constructor(name, price, pId) {
        this.name = name;
        this.price = price;
        this.pId = pId;
    }
    addToCart() {
        this.inCart = true;
    }
    buyProduct() {
        if (this.inCart) {
            return `Product  ${this.name} is ordered in ${this.price}`;
        }
        else {
            return `no product in cart`;
        }
    }
}
var product = new Product("Samsung", 100000, 102);
product.addToCart();
console.log(product.buyProduct());
var product = new Product("iPhone", 100000, 102);
product.addToCart();
console.log(product.buyProduct());

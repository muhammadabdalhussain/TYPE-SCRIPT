class Product {
    name: string;
    price: number;
    pId: number;
    isOrdered = false;
    inCart = false;
    constructor(name: string, price: number, pId: number) {
        this.name = name
        this.price = price
        this.pId = pId
    }
    addToCart(): void {
        this.inCart = true
    } buyProduct(): string {
        if (this.inCart) {
            return `Product  ${this.name} is ordered in ${this.price}`
        } else {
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
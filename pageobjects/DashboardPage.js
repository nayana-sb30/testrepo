class DashboardPage {
  constructor(page) {
    this.products = page.locator(".card-body");
    this.productText = page.locator(".card-body b");
    this.cart = page.locator("[routerlink*='cart']");
    this.Checkout = page.locator("text=Checkout");
    this.orders = page.locator("button[routerlink*='myorders']");
  }

  async searchProduct(productName) {
    const titles = await this.productText.allTextContents();
    console.log(titles);
    const count = await this.products.count();
    for (let i = 0; i < count; ++i) {
      if (await this.products.nth(i).locator("b").textContent() === productName) {
        await this.products.nth(i).locator("text= Add To Cart").click();
        break;
      }
    }
  }

  async navigateToOrders() {
    await this.orders.click();
  }

  async navigateToCart() {
    await this.cart.click();
  }
}

export default DashboardPage;


// class DashboardPage
// {
//     constructor(page)
//     {
//         this.products = page.locator(".card-body");
//         this.productText = page.locator(".card-body b");
//         this.cart = page.locator("[routerlink*='cart']");
//         this.Checkout = page.locator("text=Checkout");
//          this.orders = page.locator("button[routerlink*='myorders']");


//     }

//    async searchProduct(productName)
//     {
//         const titles = await this.productText.allTextContents();

//     console.log(titles);
//     const count = await this.products.count();
//     for(let i=0;i<count;++i)
//     {
//         if(await this.products.nth(i).locator("b").textContent() === productName)
//         {
//             //add the product to cart
//            await this.products.nth(i).locator("text= Add To Cart").click();
//             break;
//         }

//     }
//     }

//     async navigateToOrders()
// {
//     await this.orders.click();
// }


// async navigateToCart()
// {
//     await this.cart.click();
// }

// }

// //module.exports = {DashboardPage};

// export default {DashboardPage};
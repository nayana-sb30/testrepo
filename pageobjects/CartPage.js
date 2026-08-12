// const { test, expect } = require('@playwright/test');

// class CartPage {
//   constructor(page) {
//     this.page = page;
//     this.cart = page.locator("[routerlink*='cart']");
//     this.orders = page.locator("button[routerlink*='myorders']");
//     this.checkout = page.locator("text=Checkout");
//   }

//   async VerifyProductIsDisplayed(productName) {
//     const productLocator = this.getProductLocator(productName);

//     // ✅ Better: Wait specifically for the product to appear
//     await productLocator.waitFor({ state: 'visible', timeout: 5000 });

//     const isVisible = await productLocator.isVisible();
//     expect(isVisible).toBeTruthy();
//   }

//   async Checkout() {
//     await this.checkout.click();
//   }

//   getProductLocator(productName)
// {
//     return  this.page.locator("h3:has-text('"+productName+"')");
// }
// }

// export default { CartPage };



import { test, expect } from '@playwright/test';

class CartPage {
  constructor(page) {
    this.page = page;
    this.cart = page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");
  }

  async VerifyProductIsDisplayed(productName) {
    const productLocator = this.getProductLocator(productName);
    await productLocator.waitFor({ state: 'visible', timeout: 5000 });
    const isVisible = await productLocator.isVisible();
    expect(isVisible).toBeTruthy();
  }

  async Checkout() {
    await this.checkout.click();
  }

  getProductLocator(productName) {
    return this.page.locator(`h3:has-text('${productName}')`);
  }
}

export default CartPage;

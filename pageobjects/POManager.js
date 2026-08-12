import LoginPage from './LoginPage.js';
import DashboardPage from './DashboardPage.js';
import OrdersHistoryPage from './OrdersHistoryPage.js';
import OrdersReviewPage from './OrdersReviewPage.js';
import CartPage from './CartPage.js';

class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    this.ordersReviewPage = new OrdersReviewPage(this.page);
    this.cartPage = new CartPage(this.page);
  }

  getLoginPage() {
    return this.loginPage;
  }

  getCartPage() {
    return this.cartPage;
  }

  getDashboardPage() {
    return this.dashboardPage;
  }

  getOrdersHistoryPage() {
    return this.ordersHistoryPage;
  }

  getOrdersReviewPage() {
    return this.ordersReviewPage;
  }
}

export default POManager;




// // const {LoginPage} = require('./LoginPage');
// // const {DashboardPage} = require('./DashboardPage');
// // const {OrdersHistoryPage} = require('./OrdersHistoryPage');
// // const {OrdersReviewPage} = require('./OrdersReviewPage');
// // const {CartPage} = require('./CartPage');
// // class POManager
// // {
// // constructor(page)
// // {
// //     this.page = page;
// //     this.loginPage = new LoginPage(this.page);
// //     this.dashboardPage = new DashboardPage(this.page);
// //     this.ordersHistoryPage = new OrdersHistoryPage(this.page);
// //     this.ordersReviewPage = new OrdersReviewPage(this.page);
// //     this.cartPage = new CartPage(this.page);


// // }

// // getLoginPage()
// // {
// //     return this.loginPage;
// // }

// // getCartPage()
// // {
// //     return this.cartPage;
// // }

// // getDashboardPage()
// // {
// //     return this.dashboardPage;
// // }
// // getOrdersHistoryPage()
// // {
// //     return this.ordersHistoryPage;
// // }

// // getOrdersReviewPage()
// // {
// //     return this.ordersReviewPage;
// // }
// // }
// // //module.exports = {POManager};

// // export default POManager;



// import LoginPage from './LoginPage.js';
// import DashboardPage from './DashboardPage.js';
// import OrdersHistoryPage from './OrdersHistoryPage.js';
// import OrdersReviewPage from './OrdersReviewPage.js';
// import CartPage from './CartPage.js';

// class POManager {
//   constructor(page) {
//     this.page = page;
//     this.loginPage = new LoginPage(this.page);
//     this.dashboardPage = new DashboardPage(this.page);
//     this.ordersHistoryPage = new OrdersHistoryPage(this.page);
//     this.ordersReviewPage = new OrdersReviewPage(this.page);
//     this.cartPage = new CartPage(this.page);
//   }

//   getLoginPage() {
//     return this.loginPage;
//   }

//   getCartPage() {
//     return this.cartPage;
//   }

//   getDashboardPage() {
//     return this.dashboardPage;
//   }

//   getOrdersHistoryPage() {
//     return this.ordersHistoryPage;
//   }

//   getOrdersReviewPage() {
//     return this.ordersReviewPage;
//   }
// }

// export default POManager;

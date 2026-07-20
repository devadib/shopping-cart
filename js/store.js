// let allProducts = [
//     { id: 1, title: 'Album 1', price: 5, img: 'Images/Album 1.png', count: 1 },
//     { id: 2, title: 'Album 2', price: 15, img: 'Images/Album 2.png', count: 1 },
//     { id: 3, title: 'Album 3', price: 20, img: 'Images/Album 3.png', count: 1 },
//     { id: 4, title: 'Album 4', price: 100, img: 'Images/Album 4.png', count: 1 },
//     { id: 5, title: 'Coffee', price: 5, img: 'Images/Cofee.png', count: 1 },
//     { id: 6, title: 'Shirt', price: 50, img: 'Images/Shirt.png', count: 1 },
// ]

// let userBasket = []

// let $ = document
// const shopItemsContainer = $.querySelector('.shop-items')
// const bastekProductsContainer = $.querySelector('.cart-items')
// const removeAllProductsBtn = $.querySelector('#remove-all-products')
// const cartTotalPriceElem = $.querySelector('.cart-total-price')
// // const valueProduct = $.querySelectorAll(".cart-quantity-input")

// allProducts.forEach(item =>{
//       shopItemsContainer.insertAdjacentHTML("afterbegin",`
//       <div class="shop-item">
//           <span class="shop-item-title">${item.title}</span>
//           <img class="shop-item-image" src="${item.img}" />
//           <div class="shop-item-details">
//             <span class="shop-item-price">${item.price}$</span>
//             <button onclick="addItemHandler(${item.id})" class="btn btn-primary shop-item-button" type="button">
//               ADD TO CART
//             </button>
//           </div>
//         </div>`)

//     })

//     function addItemHandler (id){
//         let mainProduct = allProducts.find(item => item.id === id)
//         userBasket.push(mainProduct)
//         bastekProductsGenerator(userBasket)
//         calcTotalPrice(userBasket)
//     }
//     function bastekProductsGenerator(userBasketArray){
//         bastekProductsContainer.innerHTML = ""
//       userBasketArray.forEach(prodcuts =>{

//       bastekProductsContainer.insertAdjacentHTML("beforeend",`
//        <div class="cart-row">
//           <div class="cart-item cart-column">
//               <img class="cart-item-image" src="${prodcuts.img}" width="100" height="100">
//               <span class="cart-item-title">${prodcuts.title}</span>
//           </div>
//           <span class="cart-price cart-column">${prodcuts.price}</span>
//           <div class="cart-quantity cart-column">
//               <input onchange="changeHandler(${prodcuts.id},this.value)" class="cart-quantity-input" type="number" value="${prodcuts.count}">
//               <button onclick="removeItem(${prodcuts.id})" class="btn btn-danger" type="button">REMOVE</button>
//           </div>
//         </div>

//                 `)

//         })
//     }
//     function removeItem (id){
//         userBasket = userBasket.filter(items => items.id !== id)
//         bastekProductsGenerator(userBasket)
//         calcTotalPrice(userBasket)
//     }
//     removeAllProductsBtn.addEventListener("click",()=>{
//         userBasket = []
//         bastekProductsGenerator(userBasket)
//         calcTotalPrice(userBasket)

//     })

//     function calcTotalPrice (userBasketArray){
//         let sum = 0

//         userBasketArray.forEach(item =>{
//             sum += item.count * item.price
//         })
//         cartTotalPriceElem.innerHTML = sum

//     }
//     function changeHandler(productId,value){
//         let findProduct = userBasket.find(item => item.id === productId)
//         findProduct.count = value
//         calcTotalPrice(userBasket)

//     }

let allProducts = [
  {
    id: 1,
    title: "Album 1",
    price: 12.93,
    img: "Images/Album 1.png",
  },
  {
    id: 2,
    title: "Album 2",
    price: 21,
    img: "Images/Album 2.png",
  },
  {
    id: 3,
    title: "Album 3",
    price: 33,
    img: "Images/Album 3.png",
  },
  {
    id: 4,
    title: "Album 4",
    price: 41.98,
    img: "Images/Album 4.png",
  },
  { id: 5, title: "Coffee", price: 98, img: "Images/Cofee.png" },
  {
    id: 6,
    title: "Shirt 1",
    price: 65.33,
    img: "Images/Shirt.png",
  },
  { id: 7, title: "Shirt 2", price: 65, img: "Images/Shirt.png" },
  { id: 8, title: "Shirt 3", price: 65, img: "Images/Shirt.png" },
];

// pagination
const shopItemsContainer = document.querySelector(".shop-items");
const pagination = document.querySelector("#pagination");
let togglePage = 1;
let rowsCount = 2;

function showProduct(
  allProductArray,
  productContainer,
  currentPage,
  rowsPerPage,
) {
  productContainer.innerHTML = "";

  let endIndex = currentPage * rowsPerPage;
  let startIndex = endIndex - rowsPerPage;
  let paginatedArray = allProductArray.slice(startIndex, endIndex);

  paginatedArray.forEach((product) => {
    addProdcut(product, productContainer);
  });
}
showProduct(allProducts, shopItemsContainer, togglePage, rowsCount);

function showPaginationButtons(
  allProductArray,
  paginationContainer,
  rowsPerPage,
) {
  // empty
  paginationContainer.innerHTML = "";
  // calculater count..
  let countOfbuttons = Math.ceil(allProductArray.length / rowsPerPage);

  for (let i = 0; i < countOfbuttons; i++) {
    const buttonPage = document.createElement("div");
    buttonPage.textContent = i + 1;
    buttonPage.className =
      "page-btn flex items-center justify-center size-10 bg-gray-800 text-white text-2xl cursor-pointer";
    buttonPage.dataset.page = i + 1;
    //
    paginationContainer.append(buttonPage);
    //
    if (buttonPage.dataset.page == togglePage) {
      buttonPage.classList.add("bg-green-400");
    }
    buttonPage.addEventListener("click", (event) => {
      // document.querySelectorAll(".page-btn").forEach((btn) => {
      //   btn.classList.remove("bg-green-400");
      // });
      togglePage = Number(event.currentTarget.dataset.page);

      showPaginationButtons(allProducts, pagination, rowsCount);

      showProduct(allProducts, shopItemsContainer, togglePage, rowsCount);
    });
  }

  // function clickHandler
}

showPaginationButtons(allProducts, pagination, rowsCount);

function addProdcut(product, productWrapper) {
  productWrapper.insertAdjacentHTML(
    "beforeend",
    `
       <div data-id="${product.id}" class="shop-item">
            <span class="shop-item-title">${product.title}</span>
            <img class="shop-item-image" src="${product.img}" />
            <div class="shop-item-details">
              <span class="shop-item-price">${product.price}</span>
              <button class="btnAdd btn btn-primary shop-item-button" type="button">
                ADD TO CART
              </button>
            </div>
          </div>`,
  );
}

// add to cart

let cartItems = [];
let cartItemsContainer = document.querySelector(".cart-items");

shopItemsContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("btnAdd")) {
    const productElement = event.target.closest(".shop-item");
    let productId = Number(productElement.dataset.id);
    const product = allProducts.find((p) => p.id === productId);

    const existProduct = cartItems.find((item) => item.id === productId);

    if (existProduct) {
      existProduct.quantity++;
    } else {
      cartItems.push({
        ...product,
        quantity: 1,
      });
    }
    cartRender();
  }
});
cartItemsContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-danger")) {
    const cartRow = event.target.closest(".cart-row");
    const productid = Number(cartRow.dataset.id);
    cartItems = cartItems.filter((item) => item.id !== productid);
    cartRender();
  }
});

cartItemsContainer.addEventListener("change", (event) => {
  if (!event.target.classList.contains("cart-quantity-input")) return;

  const cartRow = event.target.closest(".cart-row");
  const productId = Number(cartRow.dataset.id);

  const product = cartItems.find((item) => item.id === productId);

  if (!product) return;

  product.quantity = Math.max(1, Number(event.target.value));

  cartRender();
});

function cartRender() {
  cartItemsContainer.innerHTML = "";
  cartItems.forEach((item) => {
    cartItemsContainer.insertAdjacentHTML(
      "beforeend",
      ` <div data-id="${item.id}" class="cart-row">
          <div class="cart-item cart-column">
            <img
              class="cart-item-image"
              src="${item.img}"
              width="100"
              height="100"
            />
            <span class="cart-item-title">${item.title}</span>
          </div>
          <span class="cart-price cart-column">${item.price}</span>
          <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="${item.quantity}" />
            <button class="btn btn-danger" type="button">REMOVE</button>
          </div>
        </div>`,
    );
  });
  updateCartTotal();
}

let cartTotalPriceElement = document.querySelector(".cart-total-price");
function updateCartTotal() {
  let totalPrice = 0;

  cartTotalPriceElement.textContent = "";

  cartItems.forEach((item) => {
    totalPrice += item.price * item.quantity;
  });
  cartTotalPriceElement.textContent = "$" + totalPrice.toFixed(2);
}

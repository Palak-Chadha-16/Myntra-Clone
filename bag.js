bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];
let bagItemObjects;

const CONVENIENCE_FEES = 99;

onLoad();


function onLoad() {
    loadBagItemsObjects();
    displayBagItems();
    displayBagSummary();
}

function displayBagSummary(){
  let bagSummaryElement = document.querySelector('.bag-summary');

  if (bagItemObjects.length === 0) {
    bagSummaryElement.innerHTML = "";
    return;
  }
  

  let totalItems = bagItems.length;
  let totalMRP = 0;
  let totalDiscount = 0;
  


 /*bagItemObjects.forEach(bagItem => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
});*/

bagItemObjects.forEach(item=>{

    totalMRP += item.original_price * item.quantity;

    totalDiscount += (item.original_price-item.current_price)*item.quantity;

});

let convenienceFee = totalMRP > 1000 ? 0 : CONVENIENCE_FEES;
let finalPayment = totalMRP - totalDiscount + convenienceFee;

bagSummaryElement.innerHTML = `
<div class="bag-summary">
    <div class="bag-details-container">
        <div class="price-header">
            PRICE DETAILS (${totalItems})
        </div>

        <div class="price-item">
            <span class="price-item-tag">Total MRP</span>
            <span class="price-item-value">₹${totalMRP}</span>
        </div>

        <div class="price-item">
            <span class="price-item-tag">Discount on MRP</span>
            <span class="price-item-value priceDetail-base-discount">
                -₹${totalDiscount}
            </span>
        </div>

        <div class="price-item">
            <span class="price-item-tag">Convenience Fee</span>
            <span class="price-item-value ${convenienceFee === 0 ? 'price-free' : ''}">
                ${convenienceFee === 0 ? "FREE" : "₹" + convenienceFee}
            </span>
        </div>

        <hr>

        <div class="price-footer">
            <span class="price-item-tag">Total Amount</span>
            <span class="price-item-value">₹${finalPayment}</span>
        </div>
    </div>

    <button class="btn-place-order">
        PLACE ORDER
    </button>
</div>`;
}

function loadBagItemsObjects(){

    let uniqueItems = [...new Set(bagItems)];

    bagItemObjects = uniqueItems.map(id=>{

        let product = items.find(item=>item.id==id);

        product.quantity = bagItems.filter(bagId=>bagId==id).length;

        return product;

    });

}


/* function displayBagItems() {
    let containerElement = document.querySelector('.bag-items-container');

    let innerHTML = '';

    bagItemObjects.forEach(bagItem => {
      if (bagItem) {
        innerHTML += generateItemHTML(bagItem);
      }
    });

    containerElement.innerHTML = innerHTML;
}*/

// with improvement
function displayBagItems() {
    let containerElement = document.querySelector('.bag-items-container');

    if (bagItemObjects.length === 0) {

        containerElement.innerHTML = `
        <div class="empty-bag">
            <span class="material-symbols-outlined empty-icon">
                shopping_bag
            </span>

            <h2>Your Bag is Empty</h2>

            <p>Looks like you haven't added anything yet.</p>

            <a href="../index.html" class="continue-shopping">
                Continue Shopping
            </a>
        </div>`;

        return;
    }

    let html = "";

    bagItemObjects.forEach(item => {
        html += generateItemHTML(item);
    });

    containerElement.innerHTML = html;
}

function removeFromBag(itemId){
  bagItems = bagItems.filter(bagItemId => bagItemId != itemId);
  localStorage.setItem('bagItems', JSON.stringify(bagItems));
  loadBagItemsObjects();
  displayBagIcon();
  displayBagItems();
  displayBagSummary();
  displayItemsOnHomePage();
}

function increaseQuantity(itemId){
   bagItems.push(itemId);
   localStorage.setItem("bagItems",JSON.stringify(bagItems));
    loadBagItemsObjects();
    displayBagItems();
    displayBagSummary();
    displayBagIcon();

}


function decreaseQuantity(itemId){
  let index=bagItems.indexOf(itemId);
  if(index!=-1){
    bagItems.splice(index,1);
  }
  localStorage.setItem("bagItems",JSON.stringify(bagItems));
  loadBagItemsObjects();
  displayBagItems();
  displayBagSummary();
  displayBagIcon();

}

function  generateItemHTML(item){
return ` <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period}</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="quantity-container">

            <button onclick="decreaseQuantity('${item.id}')">-</button>

            <span>${item.quantity}</span>

            <button onclick="increaseQuantity('${item.id}')">+</button>

           </div>

            <div class="remove-from-cart" onclick="removeFromBag(${item.id})">X</div>
          </div>`

}
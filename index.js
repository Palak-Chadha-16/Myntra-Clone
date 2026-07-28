
// making general function for this innerhtml
/* let item = {
   item_image : 'images/1.jpg',
   rating: {
      stars: 4.5,
      noOfReviews = 1400,
   },
   company_name: 'Carlton London',
   item_name: 'Rhodium-Plated CZ Floral Studs',
   current_price: '606',
   original_price: '1045',
   discount_percentage: '42',
}*/
let bagItems;
let filteredItems = [];

onLoad();

function onLoad(){
  let bagItemsStr = localStorage.getItem('bagItems');
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
  filteredItems = items;
  displayItemsOnHomePage(filteredItems);
  displayBagIcon();
  initializeSearch();
  initializeSorting();
}

/*function addToBag(itemId){
  bagItems.push(itemId);
  localStorage.setItem('bagItems', JSON.stringify(bagItems));
  displayBagIcon();
}*/

//WITH IMPROVEMENT
/*function addToBag(itemId){

    if(!bagItems.includes(itemId)){
      bagItems.push(itemId);
      localStorage.setItem('bagItems', JSON.stringify(bagItems));
      displayBagIcon();
      displayItemsOnHomePage(filteredItems);
      const product = items.find(item => item.id === itemId);
      showToast(`✅ ${product.company} added to bag`);

    }else{

        showToast("⚠️ Item already in bag");

    }

}*/

function addToBag(itemId){
   bagItems.push(itemId);
   localStorage.setItem("bagItems", JSON.stringify(bagItems));
   displayBagIcon();
   showToast("Item added to bag");
}


function displayBagIcon(){
   let bagItemCountElement = document.querySelector('.bag-item-count');
   if(bagItems.length > 0){
      bagItemCountElement.style.visibility = 'visible';
      bagItemCountElement.innerText = bagItems.length;
   }else{
      bagItemCountElement.style.visibility = 'hidden';
   }
}

function showToast(message){
   const toast = document.getElementById("toast");
   toast.innerText = message;
   toast.classList.add("show");
   setTimeout(() => {

        toast.classList.remove("show");

    },2000);

}

function initializeSearch(){
   const searchInput = document.querySelector("#search-input");
   if(!searchInput){
        return;
    }
    searchInput.addEventListener("input", function(){
    const searchText = this.value.toLowerCase();
    filteredItems = items.filter(item =>
         item.company.toLowerCase().includes(searchText) ||
         item.item_name.toLowerCase().includes(searchText)

        );

        displayItemsOnHomePage(filteredItems);
    });
}

function initializeSorting(){
    const sortSelect = document.querySelector("#sort-select");
    if(!sortSelect){
        return;
    }
    sortSelect.addEventListener("change", function(){
    let sortedItems = [...filteredItems];
     switch(this.value){
        case "low-high":
            sortedItems.sort((a,b)=>a.current_price-b.current_price);
             break;

        case "high-low":
             sortedItems.sort((a,b)=>b.current_price-a.current_price);
                break;

        case "rating":
             sortedItems.sort((a,b)=>b.rating.stars-a.rating.stars);
             break;

        case "discount":
            sortedItems.sort((a,b)=>b.discount_percentage-a.discount_percentage);
            break;

            default:
             sortedItems=[...filteredItems];

        }

        displayItemsOnHomePage(sortedItems);

    });

}


// if we use variable and arrow notation so it give error bcox we cant call variable before assign
function displayItemsOnHomePage(products){
  let itemsContainerElement = document.querySelector('.items-container');
  console.log(itemsContainerElement);
  if(!itemsContainerElement){
   return;                   //added bcoz when we link bag with this js also run this func and not able to find page
  }

  if(products.length === 0){
     itemsContainerElement.innerHTML = `
     <div class="no-products">
     <h2>No Products Found 😔</h2>

        <p>Try searching for another product.</p>

    </div>

    `;

    return;

}
  let innerHTML = '';
  products.forEach(item =>{
   innerHTML += `
   <div class="item-container">
   <img class="item-image" src="${item.image}" alt="item image">
   <div class="rating">
      ${item.rating.stars} ⭐ | ${item.rating.count}k
   </div>
   <div class="companyName">${item.company}</div>
   <div class="item-name">${item.item_name}</div>
   <div class="price">
    
    <span class="current-price">Rs ${item.current_price}</span> 
    <span class="original-price"> Rs ${item.original_price}</span>
    <span class="discount">(${item.discount_percentage}% OFF)</span>
   </div>
   <button
     class="btn-add-bag ${bagItems.includes(item.id) ? 'added' : ''}"
     onclick="addToBag('${item.id}')">

     ${bagItems.includes(item.id) ? '✓ Added' : 'Add to Bag'}

   </button>
   </div>`;
  });
  itemsContainerElement.innerHTML = innerHTML;

}




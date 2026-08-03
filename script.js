let cart = [];


// ================= SHOW PAGE =================
// LOGIN
function loginUser(){

document.getElementById("login").style.display="none";

document.getElementById("membershipIntro").style.display="flex";

setTimeout(function(){

document.getElementById("membershipIntro").style.display="none";

showPage("home");

},3000);

}


function googleLogin(){

alert("Google Login Successful");

document.getElementById("login").style.display="none";

document.getElementById("membershipIntro").style.display="flex";

setTimeout(function(){

document.getElementById("membershipIntro").style.display="none";

showPage("home");

},3000);

}

function showPage(page){

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(p){
        p.style.display = "none";
    });

    document.getElementById(page).style.display = "block";

    // Update cart whenever Cart page is opened
    if(page === "cart"){
        updateCart();
    }

}







// ================= PRODUCTS =================


let products = [


{
name:"T-Shirt",
price:"₹599",
image:"./tshirt.jpeg"
},


{
name:"Jeans",
price:"₹999",
image:"./jeans.jpeg"
},


{
name:"Shoes",
price:"₹1999",
image:"./shoes.webp"
},


{
name:"Jacket",
price:"₹2499",
image:"./jacket.webp"
},


{
name:"Burger",
price:"₹150",
image:"./burger.jpg"
},


{
name:"Pizza",
price:"₹300",
image:"./pizza.jpeg"
},


{
name:"Cake",
price:"₹500",
image:"./cake.jpg"
},


{
name:"Ice Cream",
price:"₹120",
image:"./icecreame.jpg"
},


{
name:"Lipstick",
price:"₹499",
image:"./lipstick.jpeg"
},


{
name:"Foundation",
price:"₹799",
image:"./foundation.jpg"
},


{
name:"Perfume",
price:"₹999",
image:"./perfume.jpeg"
}


];








// ================= ADD CART =================


function addCart(item){



let product = products.find(function(p){

return p.name == item;

});



let existing = cart.find(function(p){

return p.name == item;

});



if(existing){


existing.qty++;


}

else{


cart.push({

name:product.name,

price:product.price,

image:product.image,

qty:1

});


}



updateCart();


alert(item + " added to cart");


}








// ================= UPDATE CART =================


function updateCart(){

    let cartBox = document.getElementById("cart-items");
    let buyBtn = document.querySelector(".buy-btn");

    cartBox.innerHTML = "";

    if(cart.length === 0){

        cartBox.innerHTML = `
            <div class="empty-cart">
                <h2>🛒 Your Cart is Empty</h2>
                <p>Add some products to start shopping.</p>
                <button onclick="showPage('home')">
                    Continue Shopping
                </button>
            </div>
        `;

        buyBtn.style.display = "none";
        return;
    }

    buyBtn.style.display = "block";

    cart.forEach(function(p,index){

        cartBox.innerHTML += `
        <div class="product">

            <img src="${p.image}">

            <h3>${p.name}</h3>

            <p>${p.price}</p>

            <button onclick="minus(${index})">-</button>

            ${p.qty}

            <button onclick="plus(${index})">+</button>

        </div>
        `;

    });

}






// ================= PLUS =================


function plus(index){


cart[index].qty++;


updateCart();


}








// ================= MINUS =================


function minus(index){



if(cart[index].qty > 1){


cart[index].qty--;


}

else{


cart.splice(index,1);


}


updateCart();


}









// ================= SEARCH =================



function searchProduct(){



let input = document
.getElementById("searchBox")
.value
.toLowerCase();



let resultBox = document
.getElementById("searchResult");



resultBox.innerHTML="";



if(input==""){

return;

}




let result = products.filter(function(product){


return product.name
.toLowerCase()
.includes(input);


});







if(result.length > 0){



result.forEach(function(product){



resultBox.innerHTML += `



<div class="product">


<img src="${product.image}">


<h3>${product.name}</h3>


<p>${product.price}</p>


<button onclick="addCart('${product.name}')">

Add Cart

</button>


</div>



`;



});


}



else{


resultBox.innerHTML =

"<h3>No Result Found</h3>";



}


}
// ================= BUY NOW =================


function buyNow(){


showPage("payment");



let bill=document.getElementById("bill-details");


bill.innerHTML="";


let total=0;



cart.forEach(function(p){



let price=parseInt(
p.price.replace("₹","")
);



let amount=price*p.qty;



total += amount;



bill.innerHTML += `


<p>

${p.name}

×

${p.qty}

= ₹${amount}

</p>


`;



});



let delivery=50;



document.getElementById("total-price").innerHTML=


"Total Amount : ₹" + (total + delivery);





let date=new Date();



date.setDate(date.getDate()+5);



document.getElementById("arrival-date").innerHTML=


date.toDateString();



}
function closePopup(){

document.getElementById("subscriptionPopup").style.display="none";

}

let cart = [];
let total = 0;

function addToCart(name, price){
  cart.push({name, price});
  total += price;

  document.getElementById("total").innerText = total;

  let li = document.createElement("li");
  li.innerText = `${name} - ₹${price}`;
  document.getElementById("cart-items").appendChild(li);
}

function checkout(){

  if(total < 100){
    alert("Minimum cart value should be ₹100");
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;

  if(!name || !email || !address){
    alert("Please fill all details");
    return;
  }

  alert("Order placed successfully!");

  fetch("http://localhost:5000/order", {
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      name,
      email,
      address,
      cart,
      total
    })
  });
}

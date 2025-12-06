let root=document.getElementById("root")

async function product(){
  let data=await fetch("https://fakestoreapi.com/products")
  let d=await data.json()
  d.forEach(item => {
    root.innerHTML+=`
    <div class='product_details'>
    <h1 style='text-align:center'>${item.title}</h1>
    <img src=${item.image} alt=${item.title} height=150 width=150 />
    <h3>price: ₹${item.price}</h3>
    </div>
    ` 
  });
}
product()
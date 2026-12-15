
"use strict";

// ======================================
// 1. DATA PRODUK
// ======================================

const defaultProducts = [
{id:1,name:"Classic Linen Shirt",category:"Tops",price:189000,old:0,color:"White",colors:["White","Beige"],sizes:["S","M","L"],stock:15,material:"Cotton Linen",image:"https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600",latest:true,description:"A timeless linen shirt for everyday styling."},
{id:2,name:"Soft Knit Cardigan",category:"Tops",price:219000,old:259000,color:"Beige",colors:["Beige","Brown"],sizes:["S","M","L"],stock:10,material:"Cotton Knit",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600",latest:true,description:"A soft cardigan for an elegant casual look."},
{id:3,name:"Essential White Tee",category:"Tops",price:99000,old:0,color:"White",colors:["White","Black"],sizes:["XS","S","M","L","XL"],stock:25,material:"Cotton",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",latest:true,description:"A simple everyday essential."},
{id:4,name:"Elegant Blouse",category:"Tops",price:169000,old:199000,color:"Pink",colors:["Pink","White"],sizes:["S","M","L"],stock:12,material:"Cotton Blend",image:"https://i.pinimg.com/originals/d0/86/62/d086629dc622ee9ccc7de76c9b5c30e1.jpg",latest:false,description:"A feminine blouse for everyday occasions."},
{id:5,name:"Straight Leg Pants",category:"Bottoms",price:249000,old:0,color:"Brown",colors:["Brown","Black"],sizes:["S","M","L","XL"],stock:12,material:"Polyester Cotton",image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600",latest:true,description:"Classic straight-leg trousers."},
{id:6,name:"Pleated Mini Skirt",category:"Bottoms",price:179000,old:219000,color:"Beige",colors:["Beige","Black"],sizes:["S","M","L"],stock:11,material:"Polyester",image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600",latest:false,description:"A stylish pleated mini skirt."},
{id:7,name:"Wide Leg Jeans",category:"Bottoms",price:269000,old:0,color:"Black",colors:["Black","Blue"],sizes:["S","M","L","XL"],stock:14,material:"Denim",image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",latest:false,description:"Relaxed wide-leg denim."},
{id:8,name:"Minimal Midi Dress",category:"Dresses",price:299000,old:349000,color:"Black",colors:["Black","Brown"],sizes:["S","M","L"],stock:8,material:"Premium Polyester",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",latest:true,description:"A timeless midi dress."},
{id:9,name:"Satin Evening Dress",category:"Dresses",price:359000,old:399000,color:"Pink",colors:["Pink","Black"],sizes:["S","M","L"],stock:6,material:"Satin",image:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600",latest:false,description:"A graceful satin evening dress."},
{id:10,name:"Minimal Necklace",category:"Accessories",price:79000,old:0,color:"Beige",colors:["Beige"],sizes:["All"],stock:20,material:"Stainless Steel",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",latest:true,description:"A delicate necklace for daily styling."},
{id:11,name:"Classic Sunglasses",category:"Accessories",price:119000,old:149000,color:"Black",colors:["Black","Brown"],sizes:["All"],stock:16,material:"Acetate",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",latest:false,description:"Minimal sunglasses for a modern look."},
{id:12,name:"Elegant Shoulder Bag",category:"Bags",price:259000,old:0,color:"Brown",colors:["Brown","Black"],sizes:["All"],stock:10,material:"PU Leather",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",latest:true,description:"A versatile everyday shoulder bag."},
{id:13,name:"Minimal Tote Bag",category:"Bags",price:189000,old:219000,color:"Beige",colors:["Beige","Black"],sizes:["All"],stock:13,material:"Canvas",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",latest:false,description:"A spacious and practical tote bag."},
{id:14,name:"Mini Handbag",category:"Bags",price:229000,old:0,color:"Black",colors:["Black","Brown"],sizes:["All"],stock:9,material:"PU Leather",image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600",latest:false,description:"A chic mini handbag."},
{id:15,name:"Knit Outerwear",category:"Tops",price:289000,old:0,color:"Brown",colors:["Brown","Beige"],sizes:["S","M","L"],stock:7,material:"Knit",image:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600",latest:false,description:"An elegant knit outerwear piece."},
{id:16,name:"Everyday Shorts",category:"Bottoms",price:149000,old:179000,color:"Beige",colors:["Beige","Black"],sizes:["S","M","L"],stock:18,material:"Cotton",image:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",latest:false,description:"Comfortable everyday shorts."}
];

// ======================================
// 2. PENYIMPANAN DATA
// ======================================

function loadData(key,fallback){
try{
const data=localStorage.getItem(key);
return data?JSON.parse(data):fallback;
}catch(error){
return fallback;
}
}

let products=loadData("west_products",defaultProducts);
let cart=loadData("west_cart",[]);
let wishlist=loadData("west_wishlist",[]);
let user=loadData("west_user",null);
let orders=loadData("west_orders",[]);
let selectedProduct=null;

function saveData(){
try{
localStorage.setItem("west_products",JSON.stringify(products));
localStorage.setItem("west_cart",JSON.stringify(cart));
localStorage.setItem("west_wishlist",JSON.stringify(wishlist));
localStorage.setItem("west_user",JSON.stringify(user));
localStorage.setItem("west_orders",JSON.stringify(orders));
}catch(error){
console.error("Penyimpanan gagal:",error);
}
}

function money(value){
return "Rp"+Number(value).toLocaleString("id-ID");
}

function updateCounts(){
document.getElementById("cartCount").textContent=
cart.reduce((sum,item)=>sum+item.qty,0);

document.getElementById("wishCount").textContent=wishlist.length;
}

// ======================================
// 3. NAVIGASI
// ======================================

function showHome(){
document.getElementById("categoryFilter").value="";
document.getElementById("search").value="";
document.getElementById("catalogTitle").textContent="New Arrivals";
renderProducts("New Arrivals");
window.scrollTo({top:0,behavior:"smooth"});
}

function goCatalog(){
document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
}

function filterCategory(category){
document.getElementById("search").value="";

document.getElementById("categoryFilter").value=
["Tops","Bottoms","Dresses","Accessories","Bags"].includes(category)
?category:"";

document.getElementById("catalogTitle").textContent=category;

renderProducts(category);
goCatalog();
document.getElementById("navlinks").style.display="";
}

function toggleMenu(){
const menu=document.getElementById("navlinks");

if(menu.style.display==="flex"){
menu.style.display="none";
}else{
menu.style.display="flex";
menu.style.flexDirection="column";
menu.style.position="absolute";
menu.style.top="65px";
menu.style.left="0";
menu.style.right="0";
menu.style.background="white";
menu.style.padding="20px";
}
}

// ======================================
// 4. KATALOG DAN PENCARIAN
// ======================================

function productCard(p){
const liked=wishlist.includes(p.id);

return `
<div class="product-card">
<div class="product-image">
<img src="${p.image}" alt="${p.name}" loading="lazy"
onclick="openProduct(${p.id})">

${p.old>0?'<span class="tag">SALE</span>':""}

<button class="heart" onclick="toggleWish(${p.id})">
${liked?"♥":"♡"}
</button>
</div>

<div class="product-info" onclick="openProduct(${p.id})">
<h3>${p.name}</h3>
<p>${money(p.price)}
${p.old>0?'<span class="old">'+money(p.old)+'</span>':""}</p>
<small>${p.color} · ${p.category}</small>
</div>
</div>`;
}

function renderProducts(mode=""){
const query=document.getElementById("search").value.toLowerCase();
const cat=document.getElementById("categoryFilter").value;
const size=document.getElementById("sizeFilter").value;
const color=document.getElementById("colorFilter").value;
const price=document.getElementById("priceFilter").value;
const sort=document.getElementById("sort").value;

let list=[...products];

if(mode==="Sale"){
list=list.filter(p=>p.old>0);
}else if(mode==="New Arrivals"){
list=list.filter(p=>p.latest);
}

if(cat)list=list.filter(p=>p.category===cat);

if(size){
list=list.filter(p=>p.sizes.includes(size)||p.sizes.includes("All"));
}

if(color){
list=list.filter(p=>p.colors.includes(color)||p.color===color);
}

if(price){
list=list.filter(p=>p.price<=Number(price));
}

if(query){
list=list.filter(p=>
(p.name+" "+p.category+" "+p.color).toLowerCase().includes(query)
);
}

if(sort==="low")list.sort((a,b)=>a.price-b.price);
if(sort==="high")list.sort((a,b)=>b.price-a.price);

const target=document.getElementById("products");

target.innerHTML=list.length
?list.map(productCard).join("")
:'<div class="empty"><p>No products found.</p></div>';
}

function renderBest(){
document.getElementById("bestProducts").innerHTML=
products.slice(0,4).map(productCard).join("");
}

// ======================================
// 5. DETAIL PRODUK
// ======================================

function openProduct(id){
const p=products.find(item=>item.id===id);
if(!p)return;

selectedProduct=p;

document.getElementById("modalContent").innerHTML=`
<div class="modal-product">
<img src="${p.image}" alt="${p.name}">

<div>
<small>${p.category.toUpperCase()}</small>
<h2>${p.name}</h2>
<h3>${money(p.price)}</h3>

${p.old>0?'<p style="color:#999;text-decoration:line-through">'+money(p.old)+'</p>':""}

<p>${p.description}</p>
<p><b>Material:</b> ${p.material}</p>
<p><b>Stock:</b> ${p.stock}</p>

<label>COLOR</label>
<select id="productColor">
${p.colors.map(c=>`<option value="${c}">${c}</option>`).join("")}
</select>

<label>SIZE</label>
<select id="productSize">
${p.sizes.map(s=>`<option value="${s}">${s}</option>`).join("")}
</select>

<label>QUANTITY</label>
<input id="productQty" type="number" min="1" max="${p.stock}" value="1">

<button class="btn full" onclick="addToCart()">ADD TO BAG</button>

<button class="btn btn-outline full"
onclick="toggleWish(${p.id});openProduct(${p.id})">
ADD TO WISHLIST ♡
</button>
</div>
</div>`;

openModal();
}

// ======================================
// 6. KERANJANG
// ======================================

function addToCart(){
if(!selectedProduct)return;

const p=selectedProduct;
const size=document.getElementById("productSize").value;
const color=document.getElementById("productColor").value;
const qty=Math.floor(Number(document.getElementById("productQty").value));

if(!Number.isFinite(qty)||qty<1){
alert("Masukkan jumlah produk yang benar.");
return;
}

if(p.stock<1){
alert("Produk sedang habis.");
return;
}

const existing=cart.find(item=>
item.id===p.id&&item.size===size&&item.color===color
);

const previous=existing?existing.qty:0;

if(previous+qty>p.stock){
alert("Jumlah melebihi stok tersedia.");
return;
}

if(existing){
existing.qty+=qty;
}else{
cart.push({id:p.id,size:size,color:color,qty:qty});
}

saveData();
updateCounts();
closeModal();

alert("Produk berhasil ditambahkan ke shopping bag!");
}

function cartTotal(){
return cart.reduce((sum,item)=>{
const p=products.find(x=>x.id===item.id);
return sum+(p?p.price*item.qty:0);
},0);
}

function openCart(){
let html="<h2>My Shopping Bag</h2>";

if(!cart.length){
html+=`
<div class="empty">
<p>Your shopping bag is currently empty.</p>
<button class="btn" onclick="closeModal();goCatalog()">CONTINUE SHOPPING</button>
</div>`;
}else{

cart.forEach((item,index)=>{
const p=products.find(x=>x.id===item.id);
if(!p)return;

html+=`
<div class="cart-item">
<img src="${p.image}">
<div class="cart-info">
<h4>${p.name}</h4>
<p>${money(p.price)}</p>
<p>Color: ${item.color} · Size: ${item.size}</p>

<div class="qty">
<button onclick="changeQty(${index},-1)">−</button>
<span>${item.qty}</span>
<button onclick="changeQty(${index},1)">+</button>
<button class="remove" onclick="removeCart(${index})">Remove</button>
</div>
</div>
</div>`;
});

html+=`
<div class="total">
<p>Subtotal <b>${money(cartTotal())}</b></p>
<p>Shipping <b>Rp15.000</b></p>
<h3 style="margin-top:15px">Total: ${money(cartTotal()+15000)}</h3>

<button class="btn full" onclick="checkout()">PROCEED TO CHECKOUT →</button>
<button class="btn btn-outline full" onclick="closeModal()">CONTINUE SHOPPING</button>
</div>`;
}

document.getElementById("modalContent").innerHTML=html;
openModal();
}

function changeQty(index,delta){
const item=cart[index];
if(!item)return;

const p=products.find(x=>x.id===item.id);
if(!p)return;

const next=item.qty+delta;

if(next<1){
cart.splice(index,1);
}else if(next>p.stock){
alert("Stok tidak mencukupi.");
return;
}else{
item.qty=next;
}

saveData();
updateCounts();
openCart();
}

function removeCart(index){
cart.splice(index,1);
saveData();
updateCounts();
openCart();
}

// ======================================
// 7. WISHLIST
// ======================================

function toggleWish(id){
if(wishlist.includes(id)){
wishlist=wishlist.filter(x=>x!==id);
}else{
wishlist.push(id);
}

saveData();
updateCounts();
renderProducts();
renderBest();
}

function openWishlist(){
const list=products.filter(p=>wishlist.includes(p.id));

document.getElementById("modalContent").innerHTML=`
<h2>My Wishlist</h2>

${list.length?list.map(p=>`
<div class="cart-item">
<img src="${p.image}">
<div class="cart-info">
<h4>${p.name}</h4>
<p>${money(p.price)}</p>
<button class="remove" onclick="toggleWish(${p.id});openWishlist()">Remove</button>
<button class="remove" onclick="openProduct(${p.id})">View Product</button>
</div>
</div>
`).join(""):'<div class="empty"><p>Your wishlist is empty.</p></div>'}`;

openModal();
}

// ======================================
// 8. ACCOUNT DAN LOGIN DEMO
// ======================================

function openAccount(){
if(user){
document.getElementById("modalContent").innerHTML=`
<h2>My Account</h2>
<p>Welcome, ${user.name}</p>
<p>${user.email}</p>
<button class="btn full" onclick="openOrders()">MY ORDERS</button>
<button class="btn btn-outline full" onclick="logout()">LOG OUT</button>`;
}else{
document.getElementById("modalContent").innerHTML=`
<h2>Welcome Back</h2>

<label>EMAIL</label>
<input id="email" type="email" placeholder="Email address">

<label>PASSWORD</label>
<input id="password" type="password" placeholder="Password">

<button class="btn full" onclick="login()">LOGIN</button>
<button class="btn btn-outline full" onclick="register()">CREATE ACCOUNT</button>

<p class="notice">Demo only. Do not use real passwords.</p>`;
}

openModal();
}

function login(){
const email=document.getElementById("email").value.trim();
const pass=document.getElementById("password").value;

const accounts=loadData("west_accounts",[]);
const account=accounts.find(a=>a.email===email&&a.password===pass);

if(!account){
alert("Email atau password salah. Silakan registrasi.");
return;
}

user={name:account.name,email:account.email};
saveData();
openAccount();
}

function register(){
const name=prompt("Masukkan nama:");
if(!name)return;

const email=prompt("Masukkan email:");
if(!email||!email.includes("@")){
alert("Email tidak valid.");
return;
}

const password=prompt("Buat password demo:");
if(!password)return;

const accounts=loadData("west_accounts",[]);

if(accounts.some(a=>a.email===email)){
alert("Email sudah terdaftar.");
return;
}

accounts.push({name,email,password});
localStorage.setItem("west_accounts",JSON.stringify(accounts));

user={name,email};
saveData();
openAccount();
}

function logout(){
user=null;
saveData();
closeModal();
alert("Berhasil logout.");
}

// ======================================
// 9. CHECKOUT
// ======================================

function checkout(){
if(!cart.length){
alert("Keranjang masih kosong.");
return;
}

if(!user){
alert("Silakan login terlebih dahulu.");
openAccount();
return;
}

document.getElementById("modalContent").innerHTML=`
<h2>Checkout</h2>

<form id="checkoutForm">

<label>FULL NAME</label>
<input id="customerName" value="${user.name}" required>

<label>PHONE NUMBER</label>
<input id="phone" type="tel" required>

<label>DELIVERY ADDRESS</label>
<textarea id="address" rows="3" required placeholder="Complete delivery address"></textarea>

<label>PAYMENT METHOD</label>
<select id="payment">
<option>Bank Transfer</option>
<option>Virtual Account</option>
<option>QRIS (Simulation)</option>
<option>Cash on Delivery</option>
</select>

<div class="total">
<p>Subtotal <b>${money(cartTotal())}</b></p>
<p>Shipping <b>Rp15.000</b></p>
<h3 style="margin-top:12px">Total: ${money(cartTotal()+15000)}</h3>
</div>

<button class="btn full" type="submit">PLACE ORDER</button>
<p class="notice">Demo checkout. No real payment is processed.</p>

</form>`;

document.getElementById("checkoutForm").addEventListener("submit",function(e){
e.preventDefault();

for(const item of cart){
const p=products.find(x=>x.id===item.id);

if(!p||p.stock<item.qty){
alert("Stok berubah. Periksa kembali keranjang.");
return;
}
}

const order={
id:"WEST"+Date.now(),
user:user.email,
date:new Date().toLocaleString("id-ID"),
items:JSON.parse(JSON.stringify(cart)),
total:cartTotal()+15000,
name:document.getElementById("customerName").value,
phone:document.getElementById("phone").value,
address:document.getElementById("address").value,
payment:document.getElementById("payment").value,
status:"Menunggu pembayaran"
};

cart.forEach(item=>{
const p=products.find(x=>x.id===item.id);
p.stock-=item.qty;
});

orders.push(order);
cart=[];

saveData();
updateCounts();
renderProducts();

document.getElementById("modalContent").innerHTML=`
<div class="empty">
<h2>Thank You!</h2>
<p>Your order has been recorded.</p>
<p>Order ID: <b>${order.id}</b></p>
<p>Total: <b>${money(order.total)}</b></p>
<p>Status: ${order.status}</p>
<button class="btn full" onclick="openOrders()">VIEW MY ORDERS</button>
</div>`;
});
}

// ======================================
// 10. RIWAYAT PESANAN
// ======================================

function openOrders(){
if(!user){
alert("Silakan login terlebih dahulu.");
openAccount();
return;
}

const list=orders.filter(o=>o.user===user.email);

document.getElementById("modalContent").innerHTML=`
<h2>My Orders</h2>

${list.length?list.map(o=>`
<div class="total">
<b>${o.id}</b>
<p>${o.date}</p>
<p>Total: <b>${money(o.total)}</b></p>
<p>Payment: ${o.payment}</p>
<p>Status: <b>${o.status}</b></p>
<p>Delivery: ${o.address}</p>
</div>
`).join(""):'<p>You have no orders yet.</p>'}`;

openModal();
}

// ======================================
// 11. ADMIN DEMO
// ======================================

function openAdmin(){
const password=prompt("Admin password demo:");

if(password!=="admin123"){
alert("Access denied.");
return;
}

renderAdmin();
}

function renderAdmin(){
let html=`
<h2>WESTCLOTH Admin</h2>
<button class="btn" onclick="addProductForm()">+ ADD PRODUCT</button>
<h3 style="margin-top:25px">Product Management</h3>`;

products.forEach(p=>{
html+=`
<div class="admin-row">
<b>${p.name}</b>
<p>${money(p.price)} · Stock: ${p.stock}</p>
<button onclick="editProduct(${p.id})">Edit</button>
<button onclick="deleteProduct(${p.id})">Delete</button>
</div>`;
});

html+=`<h3 style="margin-top:25px">Order Management</h3>`;

orders.forEach(o=>{
html+=`
<div class="admin-row">
<b>${o.id}</b>
<p>${o.user} · ${money(o.total)}</p>
<p>Status: ${o.status}</p>

<select onchange="changeStatus('${o.id}',this.value)">
${["Menunggu pembayaran","Diproses","Dikirim","Selesai","Dibatalkan"].map(s=>
`<option value="${s}" ${s===o.status?"selected":""}>${s}</option>`
).join("")}
</select>
</div>`;
});

document.getElementById("modalContent").innerHTML=html;
openModal();
}

function addProductForm(){
document.getElementById("modalContent").innerHTML=`
<h2>Add Product</h2>

<label>PRODUCT NAME</label>
<input id="pName">

<label>CATEGORY</label>
<select id="pCategory">
<option>Tops</option>
<option>Bottoms</option>
<option>Dresses</option>
<option>Accessories</option>
<option>Bags</option>
</select>

<label>PRICE</label>
<input id="pPrice" type="number">

<label>COLOR</label>
<input id="pColor" value="Beige">

<label>SIZES</label>
<input id="pSize" value="S,M,L">

<label>STOCK</label>
<input id="pStock" type="number">

<label>IMAGE URL</label>
<input id="pImage">

<label>MATERIAL</label>
<input id="pMaterial">

<label>DESCRIPTION</label>
<textarea id="pDescription"></textarea>

<button class="btn full" onclick="saveProduct()">SAVE PRODUCT</button>`;
}

function saveProduct(){
const p={
id:Date.now(),
name:document.getElementById("pName").value.trim(),
category:document.getElementById("pCategory").value,
price:Number(document.getElementById("pPrice").value),
old:0,
color:document.getElementById("pColor").value.trim(),
colors:[document.getElementById("pColor").value.trim()],
sizes:document.getElementById("pSize").value.split(",").map(s=>s.trim()),
stock:Number(document.getElementById("pStock").value),
image:document.getElementById("pImage").value.trim(),
material:document.getElementById("pMaterial").value,
description:document.getElementById("pDescription").value,
latest:true
};

if(!p.name||!p.price||p.price<=0||!p.image||p.stock<0||!p.color){
alert("Lengkapi semua data produk dengan benar.");
return;
}

products.push(p);

saveData();
renderProducts();
renderBest();
renderAdmin();
}

function editProduct(id){
const p=products.find(x=>x.id===id);
if(!p)return;

const price=prompt("Harga baru:",p.price);
if(price===null)return;

const stock=prompt("Stok baru:",p.stock);
if(stock===null)return;

if(!Number.isFinite(Number(price))||Number(price)<=0||
!Number.isFinite(Number(stock))||Number(stock)<0){
alert("Data tidak valid.");
return;
}

p.price=Number(price);
p.stock=Number(stock);

saveData();
renderAdmin();
renderProducts();
}

function deleteProduct(id){
if(!confirm("Hapus produk ini?"))return;

products=products.filter(p=>p.id!==id);

saveData();
renderAdmin();
renderProducts();
renderBest();
}

function changeStatus(id,status){
const order=orders.find(o=>o.id===id);

if(order){
order.status=status;
saveData();
alert("Status pesanan diperbarui.");
}
}

// ======================================
// 12. NEWSLETTER
// ======================================

function subscribe(){
const email=document.getElementById("newsletterEmail").value.trim();

if(!email||!email.includes("@")){
alert("Masukkan email yang valid.");
return;
}

const list=loadData("west_newsletter",[]);

if(!list.includes(email)){
list.push(email);
}

localStorage.setItem("west_newsletter",JSON.stringify(list));

alert("Thank you for joining WESTCLOTH!");

document.getElementById("newsletterEmail").value="";
}

// ======================================
// 13. MODAL DAN STATUS INTERNET
// ======================================

function openModal(){
document.getElementById("overlay").style.display="flex";
}

function closeModal(){
document.getElementById("overlay").style.display="none";
}

function updateNetwork(){
const online=navigator.onLine;
const element=document.getElementById("network");

element.textContent=online?"● ONLINE":"● OFFLINE";
element.style.background=online?"#e5f1e4":"#f8dddd";
}

window.addEventListener("online",updateNetwork);
window.addEventListener("offline",updateNetwork);

window.addEventListener("keydown",function(e){
if(e.key==="Escape")closeModal();

if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==="a"){
openAdmin();
}
});

// ======================================
// 14. INITIALIZE WEBSITE
// ======================================

renderProducts("New Arrivals");
renderBest();
updateCounts();
updateNetwork();

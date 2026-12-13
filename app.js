const DEFAULT_PRODUCTS = [
  {id:1,name:"Wireless Headphones",price:39.99,image:"https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Classic Wristwatch",price:54.50,image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Everyday Backpack",price:32.00,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"},
  {id:4,name:"Modern Sunglasses",price:18.75,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80"},
  {id:5,name:"Travel Bottle",price:14.25,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80"},
  {id:6,name:"Desk Lamp",price:27.90,image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"}
];
const $ = (selector) => document.querySelector(selector);
const load = (key,fallback) => { try { const value=JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } };
let products = load("nova_products",DEFAULT_PRODUCTS);
let cart = load("nova_cart",[]);
let currentUser = load("nova_user",null);
const money = value => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(value);
const save = () => { localStorage.setItem("nova_products",JSON.stringify(products)); localStorage.setItem("nova_cart",JSON.stringify(cart)); };
function renderProducts(query=""){
  const filtered=products.filter(p=>p.name.toLowerCase().includes(query.toLowerCase()));
  $("#productGrid").innerHTML=filtered.length?filtered.map(p=>`<article class="product-card"><img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy" onerror="this.src='https://placehold.co/600x400?text=Product'"><div class="product-info"><h3>${escapeHTML(p.name)}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Add to cart</button></div></div></article>`).join(""):'<p class="empty-state">No products found. Try another search.</p>';
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(value){return escapeHTML(value);}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();renderCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;cart=cart.filter(x=>x.qty>0);save();renderCart();}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  $("#cartCount").textContent=count;
  $("#cartItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";return `<div class="cart-row"><div><strong>${escapeHTML(p.name)}</strong><small>${money(p.price)} each</small><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><strong>${money(p.price*item.qty)}</strong></div>`;}).join(""):'<p class="empty-state">Your cart is empty.</p>';
  const total=cart.reduce((sum,item)=>{const p=products.find(x=>x.id===item.id);return sum+(p?p.price*item.qty:0);},0);
  $("#cartTotal").textContent=money(total);
}
function showView(view){
  ["store","login","admin"].forEach(name=>$("#"+name+"View").classList.toggle("hidden",name!==view));
  document.querySelectorAll(".nav-link").forEach(btn=>btn.classList.toggle("active",btn.dataset.view===view));
  if(view==="admin")renderAdmin();
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderAdmin(){
  const isAdmin=currentUser?.email==="admin@novastore.com";
  $("#adminGate").classList.toggle("hidden",isAdmin);
  $("#adminPanel").classList.toggle("hidden",!isAdmin);
  $("#logoutBtn").classList.toggle("hidden",!currentUser);
  $("#accountLink").textContent=currentUser?"Account":"Login";
  $("#adminProductRows").innerHTML=products.map(p=>`<tr><td>${escapeHTML(p.name)}</td><td>${money(p.price)}</td><td><button class="delete-btn" data-delete="${p.id}">Delete</button></td></tr>`).join("");
}
function openCart(open){$("#cartDrawer").classList.toggle("open",open);$("#cartBackdrop").classList.toggle("hidden",!open);$("#cartDrawer").setAttribute("aria-hidden",String(!open));}
document.addEventListener("click",event=>{
  const add=event.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));
  const qty=event.target.closest("[data-qty]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
  const del=event.target.closest("[data-delete]");if(del){products=products.filter(p=>p.id!==Number(del.dataset.delete));cart=cart.filter(c=>c.id!==Number(del.dataset.delete));save();renderProducts($("#searchInput").value);renderAdmin();renderCart();}
  const view=event.target.closest("[data-view]");if(view)showView(view.dataset.view);
});
$("#searchInput").addEventListener("input",e=>renderProducts(e.target.value));
$("#cartToggle").addEventListener("click",()=>openCart(true));
$("#cartClose").addEventListener("click",()=>openCart(false));
$("#cartBackdrop").addEventListener("click",()=>openCart(false));
$("#adminLoginBtn").addEventListener("click",()=>showView("login"));
$("#loginForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email=$("#loginEmail").value.trim().toLowerCase(),password=$("#loginPassword").value;
  if(email==="admin@novastore.com"&&password!=="admin123"){$("#loginMessage").textContent="Incorrect demo administrator password.";return;}
  if(email!=="admin@novastore.com"&&password.length<4){$("#loginMessage").textContent="Password must contain at least 4 characters.";return;}
  currentUser={email};localStorage.setItem("nova_user",JSON.stringify(currentUser));$("#loginMessage").textContent="Signed in successfully.";
  $("#accountLink").textContent="Account";showView(email==="admin@novastore.com"?"admin":"store");
});
$("#logoutBtn").addEventListener("click",()=>{currentUser=null;localStorage.removeItem("nova_user");renderAdmin();showView("store");});
$("#productForm").addEventListener("submit",event=>{
  event.preventDefault();if(currentUser?.email!=="admin@novastore.com")return;
  const name=$("#newName").value.trim(),price=Number($("#newPrice").value),image=$("#newImage").value.trim()||"https://placehold.co/600x400?text=New+Product";
  if(!name||!Number.isFinite(price)||price<=0)return;
  products.push({id:Date.now(),name,price,image});save();event.target.reset();renderProducts($("#searchInput").value);renderAdmin();
});
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){alert("Your cart is empty.");return;}alert("This is a demo store. No payment has been taken.");});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();renderAdmin();
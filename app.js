const products = [
 {id:1,name:"تيشيرت أوفر سايز",cat:"men",label:"رجالي",price:420,old:500,img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"قميص كاجوال",cat:"men",label:"رجالي",price:650,old:0,img:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"جاكيت جينز",cat:"women",label:"حريمي",price:890,old:1050,img:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"طقم كاجوال",cat:"women",label:"حريمي",price:720,old:0,img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"سنيكرز رياضي",cat:"shoes",label:"كوتشات",price:1150,old:1350,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"كوتشي أبيض",cat:"shoes",label:"كوتشات",price:990,old:0,img:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"بلوزة يومية",cat:"women",label:"حريمي",price:480,old:550,img:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"هودي أساسي",cat:"men",label:"رجالي",price:780,old:0,img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"}
];
let cart=[];
const grid=document.getElementById('productGrid');
function render(list=products){grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-photo"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.old?'<span class="badge">عرض خاص</span>':''}</div><div class="product-info"><span class="product-category">${p.label}</span><h3>${p.name}</h3><span class="price">${p.price} ج.م</span>${p.old?`<span class="old-price">${p.old} ج.م</span>`:''}<button class="add-btn" onclick="addToCart(${p.id})">أضف إلى السلة +</button></div></article>`).join('');}
function addToCart(id){const p=products.find(x=>x.id===id);const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({...p,qty:1});updateCart();}
function updateCart(){document.getElementById('cartCount').textContent=cart.reduce((s,p)=>s+p.qty,0);document.getElementById('cartTotal').textContent=cart.reduce((s,p)=>s+p.price*p.qty,0)+' ج.م';document.getElementById('cartItems').innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><span>${p.name} × ${p.qty}<br>${p.price*p.qty} ج.م</span><button onclick="removeItem(${p.id})">حذف</button></div>`).join(''):'<p class="empty">السلة فارغة حاليًا.</p>';}
function removeItem(id){cart=cart.filter(p=>p.id!==id);updateCart();}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.filter==='all'?products:products.filter(p=>p.cat===b.dataset.filter));}));
document.querySelectorAll('.category-card').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===b.dataset.category));render(products.filter(p=>p.cat===b.dataset.category));document.getElementById('products').scrollIntoView();}));
document.getElementById('searchToggle').onclick=()=>{document.getElementById('searchRow').classList.toggle('show');document.getElementById('searchInput').focus();};
document.getElementById('searchInput').addEventListener('input',e=>{const q=e.target.value.trim();render(products.filter(p=>p.name.includes(q)||p.label.includes(q)));});
const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('overlay');
function openCart(){drawer.classList.add('open');overlay.classList.add('show')}function closeCart(){drawer.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('cartOpen').onclick=openCart;document.getElementById('cartClose').onclick=closeCart;overlay.onclick=closeCart;
document.getElementById('checkout').onclick=()=>{if(!cart.length){alert('أضف منتجًا إلى السلة أولاً');return;}const lines=cart.map(p=>`${p.name} × ${p.qty} = ${p.price*p.qty} جنيه`).join('%0A');const total=cart.reduce((s,p)=>s+p.price*p.qty,0);const phone='201000000000';window.open(`https://wa.me/${phone}?text=${encodeURIComponent('مرحبًا، أريد طلب المنتجات التالية:\\n')}${lines}%0Aالإجمالي: ${total} جنيه`,'_blank');};
document.getElementById('menuToggle').onclick=()=>document.querySelector('.nav').classList.toggle('open');
render();

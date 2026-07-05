const products = [
  { id: 1, name: "هدفون بلوتوث Pro X", price: 245, cat: "tech", icon: "https://espeero.com/wp-content/uploads/2023/07/981-000909-logitech-g-pro-x-wireless-lightspeed-gaming-headset-1024x576.jpg", desc: "صدای شفاف، طراحی ارگونومیک و باتری طولانی." },
  { id: 2, name: "ساعت هوشمند Nova", price: 3190, cat: "tech", icon: "https://toranji.ir/wp-content/uploads/2023/03/huawei-watch-ultimate-2.jpg", desc: "نمایشگر AMOLED، پایش سلامت و اعلان‌های هوشمند." },
  { id: 3, name: "اسپیکر رومیزی Pulse", price: 1890, cat: "tech", icon: "https://gadgetnews.net/wp-content/uploads/2017/01/JBL-Pulse-3-640x397-620x328.jpg", desc: "بیس قوی و نورپردازی جذاب برای میز کار." },
  { id: 4, name: "چراغ مطالعه RGB", price: 980, cat: "home", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFWIygi2oLKECpwyShAxrEQiZ7WPHNok-4OA&s", desc: "نور قابل تنظیم با حالت‌های رنگی مختلف." },
  { id: 5, name: "ماگ حرارتی استیل", price: 620, cat: "home", icon: "https://uraman.shop/wp-content/uploads/2025/01/380ml-coffee-00100.webp", desc: "نوشیدنی را مدت طولانی گرم نگه می‌دارد." },
  { id: 6, name: "میز لپ‌تاپ ارگونومیک", price: 2250, cat: "home", icon: "https://janebi.com/janebi/9fd2/files/503262.jpg", desc: "مناسب کار، مطالعه و استفاده طولانی مدت." },
  { id: 7, name: "هودی Oversize", price: 1490, cat: "fashion", icon: "https://yadollahi.co/wp-content/uploads/2025/10/amiri-style-arts-district-hoodie-black-yadollahi-1.webp", desc: "پارچه نرم، طراحی مدرن و مناسب استایل روزمره." },
  { id: 8, name: "کفش اسپرت Runner", price: 2890, cat: "fashion", icon: "https://irunnershoes.ir/wp-content/uploads/2025/11/i-runner-a-shoe-for-long-walks-and-daily-exercise-3.webp", desc: "سبک، راحت و مناسب فعالیت روزانه." },
  { id: 9, name: "توپ والیبال حرفه‌ای", price: 1320, cat: "sport", icon: "https://www.iransporter.com/Uploads/9/1/5/adf505e8-beae-40c3-839b-9af5552b6757.jpg", desc: "کیفیت مناسب تمرین و بازی حرفه‌ای." },
];

const fmt = n => n.toLocaleString("fa-IR") + " تومان";
const cart = JSON.parse(localStorage.getItem("cart") || "[]");

function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); updateCartCount(); }
function updateCartCount(){ document.querySelectorAll("#cart-count").forEach(el => el.textContent = cart.reduce((a,c)=>a+c.qty,0)); }

function renderProducts(targetId, list){
  const target = document.getElementById(targetId);
  if(!target) return;
  target.innerHTML = list.map(p => `
    <article class="product-card">
      <img class="product-img" src="${p.icon}">
      <div class="p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="text-base font-bold">${p.name}</h3>
            <p class="text-slate-400 text-sm mt-1">${p.desc}</p>
          </div>
          <span class="text-sky-300 text-sm text-nowrap font-black">${fmt(p.price)}</span>
        </div>
        <div class="mt-5 flex gap-2">
          <a href="product.html?id=${p.id}" class="flex-1 text-center py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition">جزئیات</a>
          <button onclick="addToCart(${p.id})" class="flex-1 py-3 rounded-2xl bg-sky-400 text-slate-950 font-bold">افزودن</button>
        </div>
      </div>
    </article>
  `).join("");
}

window.addToCart = function(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  alert("محصول به سبد خرید اضافه شد ✅");
}

function getProduct(id){ return products.find(p => p.id === Number(id)); }

function renderDetail(){
  const box = document.getElementById("product-detail");
  if(!box) return;
  const id = new URLSearchParams(location.search).get("id") || 1;
  const p = getProduct(id) || products[0];
  box.innerHTML = `
    <div class="feature-card text-center">
      <img src="${p.icon}" class="text-[9rem] leading-none py-10 rounded-full">
    </div>
    <div class="feature-card">
      <span class="inline-block px-4 py-2 rounded-full bg-sky-400/15 text-sky-300 mb-4">جزئیات محصول</span>
      <h1 class="text-4xl font-black">${p.name}</h1>
      <p class="text-slate-300 mt-4 leading-8">${p.desc} این محصول به‌صورت نمایشی برای کامل‌تر شدن سایت و نمایش حرفه‌ای رابط کاربری اضافه شده است.</p>
      <div class="mt-6 flex items-center justify-between">
        <div class="text-3xl font-black text-sky-300">${fmt(p.price)}</div>
        <button onclick="addToCart(${p.id})" class="px-6 py-4 rounded-2xl bg-sky-400 text-slate-950 font-bold">افزودن به سبد</button>
      </div>
      <ul class="mt-8 space-y-3 text-slate-300">
        <li>• کیفیت ساخت بالا و طراحی چشم‌گیر</li>
        <li>• مناسب برای نمونه‌کار حرفه‌ای</li>
        <li>• نمایش کامل در موبایل و دسکتاپ</li>
      </ul>
    </div>
  `;
}

function renderCart(){
  const box = document.getElementById("cart-items");
  if(!box) return;
  const detailed = cart.map(c => ({...getProduct(c.id), qty:c.qty})).filter(Boolean);
  box.innerHTML = detailed.length ? detailed.map(p => `
    <div class="feature-card flex items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <img src="${p.icon}" class="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-3xl">
          <h3 class="font-bold text-lg">${p.name}</h3>
          <p class="text-slate-400 text-sm">تعداد: ${p.qty}</p>
        </div>
      </div>
      <div class="text-sky-300 font-bold">${fmt(p.price * p.qty)}</div>
      
    </div>
    
  `).join("") : `<div class="feature-card text-slate-300">سبد خرید خالیه؛ یه محصول خفن اضافه کن 😄</div>`;

  const subtotal = detailed.reduce((sum,p)=>sum + p.price * p.qty, 0);
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  if(subtotalEl) subtotalEl.textContent = fmt(subtotal);
  if(totalEl) totalEl.textContent = fmt(subtotal);
}

function applyFilters(){
  const search = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const category = document.getElementById("categoryFilter")?.value || "all";
  const sort = document.getElementById("sortFilter")?.value || "popular";

  let list = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (category === "all" || p.cat === category)
  );

  if(sort === "low") list.sort((a,b)=>a.price-b.price);
  if(sort === "high") list.sort((a,b)=>b.price-a.price);

  renderProducts("product-grid", list);
}

document.addEventListener("mousemove", (e) => {
  const c = document.getElementById("cursor-follower");
  if(!c) return;
  c.style.left = e.clientX + "px";
  c.style.top = e.clientY + "px";
});

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderProducts("featured-products", products.slice(0,4));
  renderProducts("product-grid", products);
  renderDetail();
  renderCart();

  ["searchInput","categoryFilter","sortFilter"].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", applyFilters);
    if(el) el.addEventListener("change", applyFilters);
  });
});
// Mobile Menu Logic
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // انیمیشن کوچک برای باز شدن
    mobileMenu.classList.toggle('animate-in'); 
  });
}

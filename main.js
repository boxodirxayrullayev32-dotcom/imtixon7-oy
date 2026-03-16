const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list"); 
const sortSelect = document.getElementById("sort");

let allProducts = [];

function renderProducts(products) {
    list.innerHTML = "";

    if (products.length === 0) {
        list.innerHTML = `<p class="text-white">Hech narsa topilmadi</p>`;
        return;
    }

    products.forEach(product => {
        const li = document.createElement("li");
        li.className = "w-[300px] p-4 bg-[#F1F5F9] text-black rounded-md flex flex-col items-center gap-4";

        li.innerHTML = `
        <div class="text-center">
            <img class="w-[100px] h-[100px] mb-4 mx-auto" src="${product.image}" alt="${product.title}">
            <h2><span class="font-extrabold italic">ID:</span> ${product.id}</h2>
            <h2 class="font-bold"><span class="font-extrabold italic">Title:</span> ${product.title}</h2>
            <h2 class="text-black font-bold text-3xl pb-4 pt-4"><span class="font-extrabold italic">Price:</span> $${product.price}</h2>
            <p><span class="font-bold italic">Description: </span>${product.description}</p>
            <p><span class="font-extrabold italic">Category:</span> ${product.category}</p>
            <p><span class="font-extrabold italic">Rate:</span> ${product.rating.rate}</p>
            <p><span class="font-extrabold italic">Count:</span> ${product.rating.count}</p>
        </div>
        `;
        list.appendChild(li);
    });
}

async function getProducts() {
    try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        allProducts = data;
        renderProducts(allProducts);
    } catch(err) {
        console.error(err);
        list.innerHTML = `<p class="text-red-500">Mahsulotlar yuklanmadi...</p>`;
    }
}

getProducts();

function kun() {
    document.body.classList.remove("bg-gray-900","text-white");
    document.body.classList.add("bg-gray-100","text-black");
}

function tun() {
    document.body.classList.remove("bg-gray-100","text-black");
    document.body.classList.add("bg-gray-900","text-white");
}

let vaqt = document.querySelector("#hours");
let daqiqa = document.querySelector("#minute");
let soniya = document.querySelector("#second");

function soat() {
    const now = new Date();
    vaqt.textContent = String(now.getHours()).padStart(2,'0');
    daqiqa.textContent = String(now.getMinutes()).padStart(2,'0');
    soniya.textContent = String(now.getSeconds()).padStart(2,'0');
}
setInterval(soat,1000);
soat(); 

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = input.value.toLowerCase().trim();
    const filtered = allProducts.filter(product =>
        product.title.toLowerCase().includes(query)
    );
    renderProducts(filtered);
});

sortSelect.addEventListener("change", () => {
    let sortedProducts = [...allProducts];

    if (sortSelect.value === "az") {
        sortedProducts.sort((a,b) => a.title.localeCompare(b.title));
    } else if (sortSelect.value === "za") {
        sortedProducts.sort((a,b) => b.title.localeCompare(a.title));
    } else if (sortSelect.value === "price-asc") {
        sortedProducts.sort((a,b) => a.price - b.price);
    } else if (sortSelect.value === "price-desc") {
        sortedProducts.sort((a,b) => b.price - a.price);
    }

    renderProducts(sortedProducts);
});
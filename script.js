const menuData = [
    {
        id: 1,
        title: "Capuccino Nero",
        category: "cafe",
        price: "$4.50",
        desc: "Doble shot de espresso premium balanceado con leche vaporizada ultra cremosa y destellos de canela orgánica."
    },
    {
        id: 2,
        title: "Tarta de Frutos Salvajes",
        category: "postres",
        price: "$6.00",
        desc: "Masa quebrada crujiente con base de crema pastelera artesanal, coronada con frambuesas y arándanos frescos macerados."
    },
    {
        id: 3,
        title: "Avocado Toast Max",
        category: "comidas",
        price: "$9.50",
        desc: "Pan de masa madre de la casa, aguacate hass machacado, huevo poché perfecto, hojuelas de chile y sésamo negro."
    },
    {
        id: 4,
        title: "Cold Brew Infinito",
        category: "cafe",
        price: "$5.00",
        desc: "Café de especialidad extraído en frío durante 18 horas, servido con hielo cristalino y un sutil toque de vainilla."
    },
    {
        id: 5,
        title: "Croissant Supreme",
        category: "postres",
        price: "$3.75",
        desc: "Hojaldre de mantequilla pura horneado dos veces, relleno de crema frangipane y láminas de almendras tostadas."
    }
];

const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.cat-btn');
const modal = document.getElementById('details-modal');
const closeModal = document.querySelector('.close-btn');

window.addEventListener('DOMContentLoaded', () => {
    displayMenuItems(menuData);
});

function displayMenuItems(menuItems) {
    let displayMenu = menuItems.map((item) => {
        return `
            <article class="menu-item" onclick="openProductModal(${item.id})">
                <div class="item-tag">${item.category}</div>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                <div class="item-footer">
                    <span class="price">${item.price}</span>
                    <div class="plus-icon">+</div>
                </div>
            </article>
        `;
    }).join("");
    
    menuGrid.innerHTML = displayMenu;
}

filterBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const category = e.currentTarget.dataset.category;
        
        if (category === 'todos') {
            displayMenuItems(menuData);
        } else {
            const filteredMenu = menuData.filter(item => item.category === category);
            displayMenuItems(filteredMenu);
        }
    });
});

function openProductModal(id) {
    const product = menuData.find(item => item.id === id);
    if(product) {
        document.getElementById('modal-badge').innerText = `Especialidad • ${product.category}`;
        document.getElementById('modal-title').innerText = product.title;
        document.getElementById('modal-desc').innerText = product.desc;
        document.getElementById('modal-price').innerText = product.price;
        
        modal.classList.add('active');
    }
}

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.classList.remove('active');
    }
});
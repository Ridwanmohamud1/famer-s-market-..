// 1. Database (Products Array)
let products = [
    { id: 1, name: "Yaanyo Cusub", price: 20, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTF2_5lA1FZTiBdJUm_xy2VmtN-bt4flO9GOHkez4Dq460BJ0K9MEUJfiE&s" },
    { id: 2, name: "Moos Bisil", price: 15, img: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=400" },
    { id: 3, name: "Basal Cas", price: 10, img: "https://images.unsplash.com/photo-1508747703725-719777637510?w-400" },
    { id: 4, name: "Baradho", price: 25, img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" },
    { id: 5, name: "Karooto Organic", price: 12, img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400" },
    { id: 6, name: "Tufaax Cas", price: 30, img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400" },
    { id: 7, name: "Tumato", price: 18, img: "https://images.unsplash.com/photo-1561136594-7f68413baa99?w=400" },
    { id: 8, name: "Bataato", price: 22, img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400" }
];

// Stats Variables
let totalRevenue = 1240;
let orders = 18;
let customers = 45;
let editMode = false;

// 2. Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderMarket();
    renderChart();
    updateStats();
});

// 3. Render Market Products
function renderMarket(items = products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="p-info">
                <h3>${product.name}</h3>
                <p>Qiimaha: $${product.price}</p>
                <div class="card-actions">
                    <button class="btn-buy" onclick="buyProduct(${product.price}, '${product.name}')">Iibso</button>
                    <button class="btn-edit" onclick="editProduct(${product.id})">Beddel</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Tirtir</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 4. Search Functionality
document.getElementById('searchInput')?.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    if (term === '') {
        renderMarket();
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term)
    );
    renderMarket(filtered);
});

// 5. CRUD Operations
function deleteProduct(id) {
    if (!confirm('Ma hubtaa inaad tirtirto alaabtan?')) return;
    
    products = products.filter(p => p.id !== id);
    renderMarket();
    showMessage('Alaabta waa la tirtiray!', 'success');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('productId').value = product.id;
    document.getElementById('pName').value = product.name;
    document.getElementById('pPrice').value = product.price;
    document.getElementById('pImg').value = product.img;
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.textContent = "Cusboonaysii Alaabta";
    submitBtn.style.background = "var(--slack-blue)";
    
    editMode = true;
    
    // Scroll to form
    document.getElementById('admin-panel').scrollIntoView({ behavior: 'smooth' });
}

// 6. Product Form Submission
document.getElementById('productForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('productId').value;
    const name = document.getElementById('pName').value.trim();
    const price = parseInt(document.getElementById('pPrice').value);
    const img = document.getElementById('pImg').value.trim();
    const submitBtn = document.getElementById('submitBtn');

    // Validation
    if (!name || isNaN(price) || price < 1 || !img) {
        showMessage('Fadlan buuxi dhammaan meelaha si sax ah!', 'error');
        return;
    }

    if (editMode) {
        // Update existing product
        const index = products.findIndex(p => p.id == id);
        if (index !== -1) {
            products[index] = { id: parseInt(id), name, price, img };
            showMessage('Alaabta waa la cusboonaysiiyay!', 'success');
        }
        
        editMode = false;
        submitBtn.textContent = "Ku dar Suuqqa";
        submitBtn.style.background = "";
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            name,
            price,
            img
        };
        products.push(newProduct);
        showMessage('Alaabta cusub waa lagu daray suuqa!', 'success');
    }

    // Reset form and update display
    this.reset();
    renderMarket();
    updateStats();
});

// 7. Buy Product Function
window.buyProduct = function(price, name) {
    totalRevenue += price;
    orders += 1;
    customers += Math.floor(Math.random() * 2); // Random customer growth
    
    updateStats();
    renderChart();
    
    // Add to activity log
    addActivity(`${name} waa la iibsaday ($${price})`);
    
    showMessage(`Waad ku mahadsantahay iibshada ${name}!`, 'success');
};

// 8. Update Dashboard Stats
function updateStats() {
    const totalSalesEl = document.getElementById('totalSales');
    const orderCountEl = document.getElementById('orderCount');
    const customerCountEl = document.getElementById('customerCount');
    
    if (totalSalesEl) totalSalesEl.textContent = `$${totalRevenue}`;
    if (orderCountEl) orderCountEl.textContent = orders;
    if (customerCountEl) customerCountEl.textContent = customers;
}

// 9. Render Sales Chart
function renderChart() {
    const chart = document.getElementById('salesChart');
    if (!chart) return;
    
    // Generate weekly sales data
    const weeklySales = [
        { day: 'Isn', sales: 450 },
        { day: 'Tal', sales: 700 },
        { day: 'Arb', sales: 300 },
        { day: 'Kham', sales: 900 },
        { day: 'Jim', sales: totalRevenue },
        { day: 'Sab', sales: Math.floor(totalRevenue * 0.8) },
        { day: 'Axad', sales: Math.floor(totalRevenue * 0.5) }
    ];
    
    const maxVal = Math.max(...weeklySales.map(d => d.sales));
    
    chart.innerHTML = '';
    
    weeklySales.forEach(data => {
        const height = Math.max((data.sales / maxVal) * 100, 10);
        const barWrapper = document.createElement('div');
        barWrapper.className = 'bar-wrapper';
        barWrapper.innerHTML = `
            <span class="bar-value">$${data.sales}</span>
            <div class="bar" style="height: ${height}%;"></div>
            <span class="bar-day">${data.day}</span>
        `;
        chart.appendChild(barWrapper);
    });
}

// 10. Add Activity to Log
function addActivity(activity) {
    const activityList = document.querySelector('.activity-list');
    if (!activityList) return;
    
    const li = document.createElement('li');
    li.textContent = `✅ ${activity}`;
    li.style.animation = 'fadeIn 0.5s ease';
    
    activityList.insertBefore(li, activityList.firstChild);
    
    // Keep only last 5 activities
    if (activityList.children.length > 5) {
        activityList.removeChild(activityList.lastChild);
    }
}

// 11. Show Message Function
function showMessage(text, type = 'info') {
    // Create message element
    const message = document.createElement('div');
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 6px;
        color: white;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    // Set color based on type
    if (type === 'success') {
        message.style.background = 'var(--slack-green)';
    } else if (type === 'error') {
        message.style.background = '#e01e5a';
    } else {
        message.style.background = 'var(--slack-blue)';
    }
    
    // Add to page
    document.body.appendChild(message);
    
    // Remove after 3 seconds
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (message.parentNode) {
                document.body.removeChild(message);
            }
        }, 300);
    }, 3000);
}

// 12. Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 13. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
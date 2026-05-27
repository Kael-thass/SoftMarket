const products = [
    { id: 1, name: 'OfficeSuite Pro', version: '2024', category: 'office', price: 4990, description: 'Полный офисный пакет для работы с документами. Включает Word, Excel, PowerPoint.', license: 'personal', image: '📄' },
    { id: 2, name: 'PhotoMaster', version: '5.0', category: 'graphics', price: 3490, description: 'Редактор фотографий с AI-функциями и поддержкой RAW.', license: 'personal', image: '🎨' },
    { id: 3, name: 'SafeNet Antivirus', version: '2025', category: 'security', price: 2990, description: 'Защита от вирусов, фишинга и вредоносного ПО.', license: 'personal', image: '🛡️' },
    { id: 4, name: 'CodeStudio IDE', version: '3.0', category: 'dev', price: 7990, description: 'Среда разработки для Python, JavaScript, C++ и Go.', license: 'commercial', image: '💻' },
    { id: 5, name: 'VectorDraw', version: '2.1', category: 'graphics', price: 4490, description: 'Векторный графический редактор для дизайнеров.', license: 'personal', image: '✏️' },
    { id: 6, name: 'DataKeeper Backup', version: '4.2', category: 'security', price: 1990, description: 'Автоматическое резервное копирование в облако.', license: 'family', image: '💾' },
    { id: 7, name: 'TeamWork Pro', version: '3.5', category: 'office', price: 12990, description: 'Система управления проектами и задачами.', license: 'commercial', image: '👥' },
    { id: 8, name: 'SecureVPN', version: '2.0', category: 'security', price: 2490, description: 'Быстрый и безопасный VPN-клиент.', license: 'personal', image: '🔒' }
];

let currentFilters = {
    category: 'all',
    price: 30000,
    license: 'all'
};

function renderCatalog() {
    const filtered = products.filter(product => {
        if (currentFilters.category !== 'all' && product.category !== currentFilters.category) return false;
        if (product.price > currentFilters.price) return false;
        if (currentFilters.license !== 'all' && product.license !== currentFilters.license) return false;
        return true;
    });
    
    const container = document.getElementById('catalog-products');
    if (!container) return;
    
    container.innerHTML = filtered.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-card__image">${product.image}</div>
            <div class="product-card__content">
                <h3 class="product-card__title">${product.name} v${product.version}</h3>
                <div class="product-card__category">${getCategoryName(product.category)}</div>
                <p class="product-card__description">${product.description.substring(0, 60)}...</p>
                <div class="product-card__price">${product.price.toLocaleString()} ₽</div>
                <a href="product.html?id=${product.id}" class="btn product-card__btn">Купить</a>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const map = { office: 'Офисное ПО', graphics: 'Графика и дизайн', security: 'Безопасность', dev: 'Разработка' };
    return map[category] || category;
}

function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const priceValue = document.getElementById('price-value');
    const licenseFilter = document.getElementById('license-filter');
    const resetBtn = document.getElementById('reset-filters');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            currentFilters.category = e.target.value;
            renderCatalog();
        });
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('input', (e) => {
            currentFilters.price = parseInt(e.target.value);
            priceValue.textContent = `${currentFilters.price.toLocaleString()} ₽`;
            renderCatalog();
        });
    }
    
    if (licenseFilter) {
        licenseFilter.addEventListener('change', (e) => {
            currentFilters.license = e.target.value;
            renderCatalog();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentFilters = { category: 'all', price: 30000, license: 'all' };
            if (categoryFilter) categoryFilter.value = 'all';
            if (priceFilter) priceFilter.value = '30000';
            if (priceValue) priceValue.textContent = '30000 ₽';
            if (licenseFilter) licenseFilter.value = 'all';
            renderCatalog();
        });
    }
    
    // Поиск
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    function searchProducts() {
        const query = searchInput.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        const container = document.getElementById('catalog-products');
        if (!container) return;
        
        container.innerHTML = filtered.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-card__image">${product.image}</div>
                <div class="product-card__content">
                    <h3 class="product-card__title">${product.name} v${product.version}</h3>
                    <div class="product-card__category">${getCategoryName(product.category)}</div>
                    <p class="product-card__description">${product.description.substring(0, 60)}...</p>
                    <div class="product-card__price">${product.price.toLocaleString()} ₽</div>
                    <a href="product.html?id=${product.id}" class="btn product-card__btn">Купить</a>
                </div>
            </div>
        `).join('');
    }
    
    if (searchBtn) searchBtn.addEventListener('click', searchProducts);
    if (searchInput) searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchProducts();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    setupFilters();
});
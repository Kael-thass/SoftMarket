// Моковые данные товаров
const products = [
    { id: 1, name: 'OfficeSuite Pro', version: '2024', category: 'office', price: 4990, description: 'Полный офисный пакет для работы с документами', license: 'personal', image: '📄', popular: true },
    { id: 2, name: 'PhotoMaster', version: '5.0', category: 'graphics', price: 3490, description: 'Редактор фотографий с AI-функциями', license: 'personal', image: '🎨', popular: true },
    { id: 3, name: 'SafeNet Antivirus', version: '2025', category: 'security', price: 2990, description: 'Защита от вирусов и вредоносного ПО', license: 'personal', image: '🛡️', popular: true },
    { id: 4, name: 'CodeStudio IDE', version: '3.0', category: 'dev', price: 7990, description: 'Среда разработки для Python, JS, C++', license: 'commercial', image: '💻', popular: false },
    { id: 5, name: 'VectorDraw', version: '2.1', category: 'graphics', price: 4490, description: 'Векторный графический редактор', license: 'personal', image: '✏️', popular: true },
    { id: 6, name: 'DataKeeper Backup', version: '4.2', category: 'security', price: 1990, description: 'Автоматическое резервное копирование', license: 'personal', image: '💾', popular: false }
];

function renderPopularProducts() {
    const popularProducts = products.filter(p => p.popular);
    const container = document.getElementById('popular-products');
    if (!container) return;
    
    container.innerHTML = popularProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-card__image">${product.image}</div>
            <div class="product-card__content">
                <h3 class="product-card__title">${product.name}</h3>
                <div class="product-card__category">${getCategoryName(product.category)}</div>
                <p class="product-card__description">${product.description.substring(0, 60)}...</p>
                <div class="product-card__price">${product.price.toLocaleString()} ₽</div>
                <button class="btn product-card__btn buy-btn" data-id="${product.id}">Купить</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            alert(`Переход к оплате за "${product.name}" (${product.price} ₽)`);
            // Здесь была бы реальная интеграция с платёжным шлюзом
        });
    });
}

function getCategoryName(category) {
    const categories = {
        office: 'Офисное ПО',
        graphics: 'Графика и дизайн',
        security: 'Безопасность',
        dev: 'Разработка'
    };
    return categories[category] || category;
}

document.addEventListener('DOMContentLoaded', renderPopularProducts);
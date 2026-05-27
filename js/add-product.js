document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('product-form');
    const messageDiv = document.getElementById('form-message');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Сбор данных
        const productName = document.getElementById('product-name').value.trim();
        const productVersion = document.getElementById('product-version').value.trim();
        const productCategory = document.getElementById('product-category').value;
        const productPrice = document.getElementById('product-price').value;
        const productDescription = document.getElementById('product-description').value.trim();
        const productLink = document.getElementById('product-link').value.trim();
        const sellerEmail = document.getElementById('seller-email').value.trim();
        
        // Валидация
        if (!productName || !productVersion || !productCategory || !productPrice || !productDescription || !productLink || !sellerEmail) {
            showMessage('Заполните все обязательные поля', 'error');
            return;
        }
        
        if (parseFloat(productPrice) <= 0) {
            showMessage('Цена должна быть больше 0', 'error');
            return;
        }
        
        if (!/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(sellerEmail)) {
            showMessage('Введите корректный email', 'error');
            return;
        }
        
        // Здесь была бы реальная отправка на сервер (AJAX)
        // Эмулируем успешную отправку
        showMessage('Заявка принята! Мы свяжемся с вами в ближайшее время.', 'success');
        
        // Очистка формы
        form.reset();
        
        // Через 3 секунды скрываем сообщение
        setTimeout(() => {
            if (messageDiv) {
                messageDiv.style.display = 'none';
            }
        }, 5000);
    });
    
    function showMessage(text, type) {
        if (!messageDiv) return;
        messageDiv.textContent = text;
        messageDiv.className = `form-message ${type}`;
        messageDiv.style.display = 'block';
    }
});
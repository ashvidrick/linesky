document.addEventListener("DOMContentLoaded", function() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    
    if (headerPlaceholder) {
        fetch('header.html')
            .then(response => {
                if (!response.ok) throw new Error('Ошибка сети');
                return response.text();
            })
            .then(data => {
                headerPlaceholder.innerHTML = data;
                
                // Важный хак: находим все элементы внутри загруженной шапки
                // и убираем жесткую фиксацию по ширине (1468px), чтобы она тянулась
                const headerDiv = headerPlaceholder.querySelector('div[data-layer="Шапка сайта"]');
                if (headerDiv) {
                    headerDiv.style.width = '100%';
                }
            })
            .catch(error => console.error('Не удалось загрузить шапку:', error));
    }
});

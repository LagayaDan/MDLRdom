document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('click', () => {
        const url = item.getAttribute('data-href');
        if (url) {
            window.location.href = url;
        }
    });
});

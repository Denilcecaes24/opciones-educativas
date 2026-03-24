document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const parentItem = header.parentNode;
  
        // Cerrar todos los acordeones abiertos
        document.querySelectorAll('.accordion-itemm').forEach(item => {
            if (item !== parentItem) {
                item.classList.remove('active');
            }
        });
  
        // Alternar el estado activo para el acordeón clickeado
        parentItem.classList.toggle('active');
    });
  });
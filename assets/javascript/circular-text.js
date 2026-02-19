// Función para crear texto circular
function createCircularText() {
    const textElement = document.querySelector('.circular-text-content');
    if (!textElement) return;
    
    const text = textElement.textContent;
    const radius = 85; // Radio del círculo
    const characters = text.split('');
    
    // Limpiar el contenido actual
    textElement.innerHTML = '';
    textElement.style.position = 'absolute';
    textElement.style.width = '100%';
    textElement.style.height = '100%';
    textElement.style.top = '0';
    textElement.style.left = '0';
    
    // Crear spans para cada caracter
    characters.forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.position = 'absolute';
        span.style.left = '50%';
        span.style.top = '50%';
        span.style.transformOrigin = '0 0';
        span.style.fontSize = '12px';
        span.style.fontWeight = 'bold';
        span.style.color = '#FF4D4D';
        span.style.whiteSpace = 'nowrap';
        
        // Calcular el ángulo para cada caracter
        const angle = (index * 360) / characters.length;
        const angleRad = (angle * Math.PI) / 180;
        
        // Posicionar el caracter en el círculo
        const x = radius * Math.cos(angleRad);
        const y = radius * Math.sin(angleRad);
        
        span.style.transform = `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`;
        
        textElement.appendChild(span);
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', createCircularText);

// También inicializar si el contenido se carga dinámicamente
window.addEventListener('load', createCircularText);

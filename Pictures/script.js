document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os cabeçalhos de accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            // Pega o conteúdo correspondente
            const content = this.nextElementSibling;
            
            // Verifica se o conteúdo está expandido
            const isExpanded = this.getAttribute('aria-expanded') === 'true' || false;

            // Fecha todos os outros (comportamento de um único item aberto)
            accordionHeaders.forEach(otherHeader => {
                const otherContent = otherHeader.nextElementSibling;
                if (otherHeader !== this) {
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherContent.style.maxHeight = null;
                }
            });

            // Abre ou fecha o item clicado
            if (!isExpanded) {
                this.setAttribute('aria-expanded', 'true');
                // Define o max-height para a altura real do conteúdo + um buffer
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                this.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            }
        });
    });
});
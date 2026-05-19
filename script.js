document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = this;
    const btn = form.querySelector('button');
    const msg = document.getElementById('msgSucesso');

    // Efeito de "Enviando..."
    btn.textContent = 'Enviando...';
    btn.style.opacity = '0.7';

    // Simula um delay de carregamento de 1 segundo para parecer mais real
    setTimeout(() => {
        msg.style.display = 'block';
        msg.style.animation = 'fadeIn 0.5s ease';
        form.reset();
        
        btn.textContent = 'Inscrever-se';
        btn.style.opacity = '1';

        // Esconde a mensagem após 4 segundos
        setTimeout(() => {
            msg.style.display = 'none';
        }, 4000);
    }, 1000);
});
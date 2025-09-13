document.addEventListener('DOMContentLoaded', () => {
    // Função para lidar com o envio de formulários
    function handleFormSubmit(formId, messageId) {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault(); // Impede o envio real do formulário
                
                const messageElement = document.getElementById(messageId);
                messageElement.textContent = 'Formulário enviado com sucesso! Obrigado pelo seu interesse.';
                messageElement.style.color = '#008000';
                form.reset(); // Limpa os campos do formulário
            });
        }
    }

    // Chama a função para o formulário do psicólogo
    handleFormSubmit('psicologo-form', 'psicologo-message');

    // Chama a função para o formulário do aluno
    handleFormSubmit('aluno-form', 'aluno-message');
});
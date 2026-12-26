const form = document.getElementById('contato-form');
const statusEnvio = document.getElementById('form-status');
const btnEnviar = form.querySelector('input[type="submit"]');

let temporizador;

function mostrarStatus(tipo, mensagem) {
    const icones = {
        sucesso: 'bi-check-circle-fill',
        erro: 'bi-x-circle-fill'
    };

    statusEnvio.className = `form-status ${tipo}`;
    statusEnvio.innerHTML = `<i class="bi ${icones[tipo]}" aria-hidden="true"></i> ${mensagem}`;

    // Some com a mensagem depois de 6 segundos
    temporizador = setTimeout(limparStatus, 6000);
}

function limparStatus() {
    clearTimeout(temporizador);
    statusEnvio.className = 'form-status';
    statusEnvio.textContent = '';
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // impede o redirecionamento para o Formspree

    limparStatus();
    btnEnviar.disabled = true;
    btnEnviar.value = 'ENVIANDO...';

    try {
        const resposta = await fetch(form.action, {
            method: form.method,
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });

        if (!resposta.ok) {
            const detalhes = await resposta.json().catch(() => null);
            console.error('Formspree recusou o envio:', resposta.status, detalhes);
            mostrarStatus('erro', 'Erro ao enviar e-mail');
            return;
        }

        form.reset();
        mostrarStatus('sucesso', 'E-mail enviado com sucesso');
    } catch (erro) {
        console.error('Falha de conexão:', erro);
        mostrarStatus('erro', 'Erro ao enviar e-mail');
    } finally {
        btnEnviar.disabled = false;
        btnEnviar.value = 'ENVIAR';
    }
});

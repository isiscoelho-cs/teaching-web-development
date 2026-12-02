const botao = document.querySelector('#acao');
const status = document.querySelector('#status');

botao.addEventListener('click', () => {
  status.textContent = 'Obrigado pelo interesse! Esta demonstração não envia nem armazena dados.';
  botao.textContent = 'Interesse registrado nesta sessão';
  botao.disabled = true;
});

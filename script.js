// Seleciona o formulário pelo ID
const formulario = document.getElementById('meu-formulario');

formulario.addEventListener('submit', function(event) {
  
  //Impede o comportamento padrão do formulário de recarregar
  event.preventDefault();

  //Captura os valores que o usuário digitou
  const nome = document.getElementById('campo-nome').value.trim();
  const email = document.getElementById('campo-email').value.trim();
  const mensagem = document.getElementById('campo-mensagem').value.trim();

  //Verifica se algum campo está vazio
  if (nome === '' || email === '' || mensagem === '') {
    alert('⚠️ Por favor, preencha todos os campos antes de enviar!');
    return; // Para a execução do código aqui se der erro
  }

  //Validação simples de E-mail verifica se tem @ e .
  if (!email.includes('@') || !email.includes('.')) {
    alert('❌ Por favor, insira um endereço de e-mail válido.');
    return;
  }

  //Sucesso!
  alert(`✅ Tudo certo, ${nome}! Sua mensagem foi "enviada" com sucesso.`);

  // 6. Limpa os campos do formulário para o próximo uso
  formulario.reset();
});
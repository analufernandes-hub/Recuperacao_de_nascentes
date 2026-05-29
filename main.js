// Aguarda o documento HTML carregar totalmente
document.addEventListener("DOMContentLoaded", function() {
    
    // Vincula a ação de clique do botão à função de cálculo
    const botaoCalcular = document.getElementById('btn-calcular');
    if (botaoCalcular) {
        botaoCalcular.addEventListener('click', calcularImpacto);
    }
});

function calcularImpacto() {
    // Captura os elementos da página
    const areaInput = document.getElementById('area').value;
    const resultadoDiv = document.getElementById('resultado');
    const arvoresTexto = document.getElementById('arvores-texto');
    const aguaTexto = document.getElementById('agua-texto');

    // Validação básica de segurança de dados
    if (areaInput <= 0 || areaInput === "") {
        alert("Por favor, insira um valor de área válido em metros quadrados.");
        return;
    }

    // Lógica com base científica simplificada para o Agrinho:
    // Estimativa de 1 árvore nativa a cada 10m²
    // Cada m² de mata protegida ajuda a infiltrar cerca de 500 litros de água da chuva/ano
    const estimativaArvores = Math.round(areaInput / 10);
    const estimativaAgua = Math.round(areaInput * 500);

    // Atualiza os textos na interface formatando os números para o padrão brasileiro
    arvoresTexto.innerHTML = `🌱 <strong>Potencial de Plantio:</strong> Cerca de <strong>${estimativaArvores} árvores nativas</strong> recomendadas para esta área.`;
    aguaTexto.innerHTML = `💧 <strong>Retenção Hídrica:</strong> Ajuda a infiltrar e filtrar aproximadamente <strong>${estimativaAgua.toLocaleString('pt-BR')} litros</strong> de água por ano no lençol freático.`;

    // Mostra o quadro azul de resultados na tela
    resultadoDiv.style.display = 'block';
}

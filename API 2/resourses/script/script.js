async function loadData(cep) {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    return res.ok ? res.json() : false;
}

const cep = prompt("Digite o seu CEP");
const dados = await loadData(cep);

if (!dados || dados.erro) {
    document.body.innerHTML = `
<div class="error-wrapper">
    <div class="error-card">
        <span class="error-icon">❌</span>
        <h2> c e p não encontrado</h2>
        <p>O CEP <strong>${cep}</strong> não existe ou é inválido. Verifique e tente novamente.</p>
        <button onclick="location.reload()">Tentar novamente</button>
    </div>
</div>
`;
} else {
    document.body.innerHTML = `
<div class="page-wrapper">
    <div class="card">
        <div class="card-header">
            <h1>Resultado da Consulta</h1>
            <span class="subtitle">✦ ✦ ✦</span>
        </div>
        <ul class="info-list">
            <li><span class="label">CEP</span><span class="value">${dados.cep}</span></li>
            <li><span class="label">Logradouro</span><span class="value">${dados.logradouro}</span></li>
            <li><span class="label">Bairro</span><span class="value">${dados.bairro}</span></li>
            <li><span class="label">Cidade</span><span class="value">${dados.localidade}</span></li>
            <li><span class="label">UF</span><span class="value">${dados.uf}</span></li>
            <li><span class="label">Estado</span><span class="value">${dados.estado}</span></li>
            <li><span class="label">Região</span><span class="value">${dados.regiao}</span></li>
            <li><span class="label">DDD</span><span class="value">${dados.ddd}</span></li>
        </ul>
    </div>
</div>
`;
}

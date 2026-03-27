// Banco de dados de inteligência técnica
const db = {
    comum: [
        { keys: ["sela", "segura", "solta", "pulso"], titulo: "Falha no Contato de Selo (13-14)", sol: "1. Verifique se o contato auxiliar NA (13-14) está em paralelo com o botão LIGA.<br>2. Teste a continuidade dos cabos da botoeira.", img: "contato_selo" },
        { keys: ["nada", "não liga", "morto", "parado"], titulo: "Interrupção Total de Comando", sol: "1. Verifique o botão de Emergência.<br>2. Teste o contato 95-96 do Relé Térmico.<br>3. Verifique o fusível de comando.", img: "emergencia" },
        { keys: ["ronca", "fase", "vibra", "queima"], titulo: "Falta de Fase na Potência", sol: "1. Meça a tensão nas 3 fases.<br>2. Verifique fusíveis de força.<br>3. Cheque se o motor está travado.", img: "falta_fase" }
    ],
    reversao: [
        { keys: ["curto", "estouro", "fogo", "aperto"], titulo: "Curto por Falha de Intertravamento", sol: "1. O comando de K1 deve passar pelo NF de K2 e vice-versa.<br>2. Verifique se os contatos auxiliares NF (21-22) estão funcionando.", img: "intertravamento" },
        { keys: ["lado", "mesmo", "não vira"], titulo: "Falta de Inversão de Fase", sol: "1. No contator K2, inverta duas fases na saída (ex: L1 e L3).", img: "inversao_fase" }
    ]
};

function analisarProblema() {
    const sistema = document.querySelector('input[name="sistema"]:checked').value;
    const texto = document.getElementById('userInput').value.toLowerCase();
    
    if (texto.length < 3) return alert("Descreva o problema melhor.");

    let achado = (sistema === 'reversao') ? db.reversao.find(f => f.keys.some(k => texto.includes(k))) : null;
    if (!achado) achado = db.comum.find(f => f.keys.some(k => texto.includes(k)));

    if (achado) exibir(achado, sistema);
    else alert("Sintoma não identificado. Tente: 'ronca', 'curto' ou 'sela'.");
}

function exibir(data, sistema) {
    document.getElementById('resTitulo').innerText = data.titulo;
    document.getElementById('resSolucao').innerHTML = data.sol;
    
    const query = encodeURIComponent(`esquema elétrico ${data.titulo} motor`);
    document.getElementById('btnWeb').href = `https://www.google.com/search?q=${query}&tbm=isch`;

    const imgDiv = document.getElementById('resImagem');
    let icon = '';
    
    switch(data.img) {
        case 'contato_selo': icon = 'bi-toggle-on text-primary'; break;
        case 'intertravamento': icon = 'bi-x-circle-fill text-danger'; break;
        case 'falta_fase': icon = 'bi-lightning-charge text-warning'; break;
        default: icon = 'bi-tools text-secondary';
    }
    
    imgDiv.innerHTML = `<i class="bi ${icon}" style="font-size: 5rem;"></i>`;
    document.getElementById('painelResultado').style.display = 'block';
}
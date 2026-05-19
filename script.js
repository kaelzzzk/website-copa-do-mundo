
const jogadoresEquador = [
    { nome: "Enner Valencia", idade: 34, pos: "Atacante (Goleador)", altura: 1.77, peso: 74 },
    { nome: "Moisés Caicedo", idade: 22, pos: "Meio-Campo (Motor do time)", altura: 1.78, peso: 73 },
    { nome: "Piero Hincapié", idade: 22, pos: "Zagueiro (Defesa central)", altura: 1.84, peso: 77 },
    { nome: "Alexander Domínguez", idade: 36, pos: "Goleiro (Paredão)", altura: 1.96, peso: 86 },
    { nome: "Pervis Estupiñán", idade: 26, pos: "Lateral (Velocidade na ala)", altura: 1.75, peso: 73 },
    { nome: "Kendry Páez", idade: 18, pos: "Meia Armador (Revelação)", altura: 1.77, peso: 68 },
    { nome: "Félix Torres", idade: 27, pos: "Zagueiro (Força aérea)", altura: 1.87, peso: 79 },
    { nome: "Willian Pacho", idade: 24, pos: "Zagueiro (Segurança)", altura: 1.87, peso: 81 },
    { nome: "Angelo Preciado", idade: 28, pos: "Lateral Direito", altura: 1.73, peso: 71 },
    { nome: "Kevin Rodríguez", idade: 26, pos: "Atacante (Explosão)", altura: 1.90, peso: 82 }
];


function descobrirJogador() {
    const nomeUser = document.getElementById('userNome').value;
    const alturaUser = parseFloat(document.getElementById('userAltura').value);
    const pesoUser = parseFloat(document.getElementById('userPeso').value);

    if (!nomeUser || !alturaUser || !pesoUser) {
        alert("Ops! Preencha seu nome, altura e peso para continuar.");
        return;
    }

    let menorDiferenca = Infinity;
    let jogadorSorteado = null;

   
    jogadoresEquador.forEach(jogador => {
        let difAltura = (alturaUser - jogador.altura) * 100;
        let difPeso = pesoUser - jogador.peso;
        let diferencaTotal = Math.sqrt(Math.pow(difAltura, 2) + Math.pow(difPeso, 2));

        if (diferencaTotal < menorDiferenca) {
            menorDiferenca = diferencaTotal;
            jogadorSorteado = jogador;
        }
    });

    
    const resultadoDiv = document.getElementById('resultadoJogador');
    resultadoDiv.style.display = 'block';
    
    document.getElementById('nomeResultado').innerText = `Olá, ${nomeUser}!`;
    document.getElementById('detalhesResultado').innerHTML = `
        <p>Com base no seu perfil físico, você seria o reserva imediato de:</p>
        <div class="destaque-resultado">
            <strong>${jogadorSorteado.nome}</strong><br>
            <span>Posição: ${jogadorSorteado.pos}</span><br>
            <span>Idade: ${jogadorSorteado.idade} anos</span>
        </div>
        <p class="nota-tecnica">* Comparação baseada em Altura (${jogadorSorteado.altura}m) e Peso (${jogadorSorteado.peso}kg).</p>
    `;
}

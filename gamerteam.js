const ler = require("prompt-sync")();
let participantes = [];
let programaAtivo = true;

function exibirMenu() {
  console.log("\n===== GAMERTEAM MANAGER =====");
  console.log("1 - Cadastrar jogador");
  console.log("2 - Listar jogadores");
  console.log("3 - Buscar jogador");
  console.log("4 - Atualizar pontuação");
  console.log("5 - Sair");
}

function registrarJogador() {
  let nome = ler("Digite o nome do jogador: ").trim();
  let equipe = ler("Digite a equipe do jogador: ").trim();
  let pontosTexto = ler("Digite a pontuação inicial: ").trim();
  let pontosIniciais = Number(pontosTexto);

  if (nome === "" || equipe === "" || pontosTexto === "" || isNaN(pontosIniciais) || pontosIniciais < 0) {
    console.log("Dados inválidos. Cadastro cancelado.");
    return;
  }

  for (let i = 0; i < participantes.length; i++) {
    if (participantes[i].nome.toLowerCase() === nome.toLowerCase()) {
      console.log("Já existe um jogador com esse nome. Cadastro cancelado.");
      return;
    }
  }

  let novoJogador = {
    nome: nome,
    equipe: equipe,
    pontos: pontosIniciais
  };

  participantes.push(novoJogador);
  console.log("Jogador cadastrado com sucesso!");
}

function exibirJogadores() {
  if (participantes.length === 0) {
    console.log("Nenhum jogador cadastrado.");
    return;
  }

  console.log("\n===== JOGADORES CADASTRADOS =====");
  for (let i = 0; i < participantes.length; i++) {
    console.log(
      (i + 1) + ". " +
      participantes[i].nome +
      " | Equipe: " +
      participantes[i].equipe +
      " | Pontos: " +
      participantes[i].pontos
    );
  }
}

function procurarJogador() {
  let nomeBusca = ler("Qual jogador deseja procurar? ").trim();
  let achou = false;

  for (let i = 0; i < participantes.length; i++) {
    if (participantes[i].nome.toLowerCase() === nomeBusca.toLowerCase()) {
      console.log("\nJOGADOR ENCONTRADO!");
      console.log("Nome: " + participantes[i].nome);
      console.log("Equipe: " + participantes[i].equipe);
      console.log("Pontuação: " + participantes[i].pontos);
      achou = true;
      break;
    }
  }

  if (!achou) {
    console.log("Jogador não encontrado.");
  }
}

function atualizarPontos() {
  console.log("\n--- ATUALIZAÇÃO DE RANKING ---");
  let nomeBusca = ler("Qual jogador deseja atualizar? ").trim();
  let achouJogador = false;

  for (let i = 0; i < participantes.length; i++) {
    if (participantes[i].nome.toLowerCase() === nomeBusca.toLowerCase()) {
      let ganhoTexto = ler("Quantos pontos ele ganhou hoje? ").trim();
      let pontosGanhos = Number(ganhoTexto);

      if (ganhoTexto === "" || isNaN(pontosGanhos) || pontosGanhos < 0) {
        console.log("Quantidade de pontos inválida. Digite um valor igual ou maior que zero.");
        return;
      }

      participantes[i].pontos = participantes[i].pontos + pontosGanhos;
      console.log(
        "SUCESSO! A pontuação de " +
        participantes[i].nome +
        " agora é " +
        participantes[i].pontos +
        " pontos!"
      );
      achouJogador = true;
      break;
    }
  }

  if (!achouJogador) {
    console.log("ERRO! Jogador não encontrado.");
  }
}

while (programaAtivo) {
  exibirMenu();
  let escolha = ler("Escolha uma opção: ").trim();

  switch (escolha) {
    case "1":
      registrarJogador();
      break;
    case "2":
      exibirJogadores();
      break;
    case "3":
      procurarJogador();
      break;
    case "4":
      atualizarPontos();
      break;
    case "5":
      programaAtivo = false;
      console.log("Sistema encerrado. Até mais!");
      break;
    default:
      console.log("Opção inválida. Escolha uma opção do menu.");
      break;
  }
}
let fotoAtual = 1; // Inicia com a primeira foto

// Lista com as 12 fotos
const fotos = [
  "img/sitebento1.jpeg",
  "img/sitebento2.jpeg",
  "img/sitebento3.jpeg",
  "img/sitebento4.jpeg",
  "img/sitebento5.jpeg",
  "img/sitebento6.jpeg",
  "img/sitebento7.jpeg",
  "img/sitebento8.jpeg",
  "img/sitebento9.jpeg",
  "img/sitebento10.jpeg",
  "img/sitebento11.jpeg",
  "img/sitebento12.jpeg"
];

// Função para trocar a foto
function trocarFoto() {
  const foto = document.getElementById("fotoPrincipal");
  
  // Atualiza a foto de acordo com o índice e volta para 1 se atingir o final da lista
  foto.src = fotos[fotoAtual - 1];  // Foto atual

  // Incrementa para a próxima foto ou volta para a primeira foto
  fotoAtual = fotoAtual === fotos.length ? 1 : fotoAtual + 1;
}

// Função para mostrar a mensagem
function mostrarMensagem() {
  alert("Oi, professor! Essa página foi feita com carinho pela Mavi e inspirada no Bentinho 🐶");
}
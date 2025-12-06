const { PrismaClient } = require("@prisma/client");
const playlistRepo = require("./repositories/playlistRepository");

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando teste de busca de playlist por ID usando findById...\n");

  const playlist_id = 15;     
  const usuario_id = 20;    

  const playlist = await playlistRepo.findById(playlist_id, usuario_id);

  if (!playlist) {
    console.log("Nenhuma playlist encontrada com esse ID e usuário.");
  } else {
    console.log("Playlist encontrada:");
    console.log(playlist);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Erro:", e);
    await prisma.$disconnect();
    process.exit(1);
  });

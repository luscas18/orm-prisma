const { PrismaClient } = require("@prisma/client");
const usuarioRepo = require("./repositories/usuarioRepository");
const artistaRepo = require("./repositories/artistaRepository");
const musicaRepo = require("./repositories/musicaRepository");
const playlistRepo = require("./repositories/playlistRepository");
const musicaPlaylistRepo = require("./repositories/musicaPlaylistRepository");

const prisma = new PrismaClient();

async function main() {
  const usuario = await usuarioRepo.create({
    username: "testeadc",
    email: "testeadc@example.com",
  });
  console.log("Usuário criado:", usuario);

  const artista = await artistaRepo.create({
    nome: "AC/DC",
    nacionalidade: "Australiana",
  });
  console.log("Artista criado:", artista);

  const musica = await prisma.musica.create({ data }).artista;

  const playlist = await playlistRepo.create({
    usuario_id: usuario.id,
    nome: "Clássicos do Rock - AC/DC",
  });
  console.log("Playlist criada:", playlist);

  const musicaPlaylist = await musicaPlaylistRepo.create({
    musica_id: musica.id,
    playlist_id: playlist.playlist_id,
    usuario_id: usuario.id,
    ordem_na_playlist: 1,
  });
  console.log("Música adicionada à playlist:", musicaPlaylist);

  const usuarioAtualizado = await usuarioRepo.update(usuario.id, {
    username: "angus_young_updated",
  });
  console.log("Usuário atualizado:", usuarioAtualizado);

  const artistaAtualizado = await artistaRepo.update(artista.id, {
    nome: "AC/DC (Remastered Edition)",
  });
  console.log("Artista atualizado:", artistaAtualizado);

  const musicaAtualizada = await musicaRepo.update(musica.id, {
    titulo: "Back in Black (Live Version)",
  });
  console.log("Música atualizada:", musicaAtualizada);



  const playlistAtualizada = await playlistRepo.update(
    playlist.playlist_id,
    playlist.usuario_id,
    { nome: "Clássicos do Rock - AC/DC (Atualizada)" }
  );
  console.log("Playlist atualizada:", playlistAtualizada);

  console.log("\nTeste completo com AC/DC finalizado com sucesso!");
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

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function create(data) {
  return await prisma.musicaPlaylist.create({ data });
}
async function findAll() {
  return await prisma.musicaPlaylist.findMany();
}
async function findByIds(musica_id, playlist_id, usuario_id) {
  return await prisma.musicaPlaylist.findUnique({
    where: { musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id } },
  });
}
async function update(musica_id, playlist_id, usuario_id, data) {
  return await prisma.musicaPlaylist.update({
    where: { musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id } },
    data,
  });
}
async function remove(musica_id, playlist_id, usuario_id) {
  return await prisma.musicaPlaylist.delete({
    where: { musica_id_playlist_id_usuario_id: { musica_id, playlist_id, usuario_id } },
  });
}

module.exports = { create, findAll, findByIds, update, remove };

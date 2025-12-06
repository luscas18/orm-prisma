const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function create(data) {
  return await prisma.playlist.create({ data });
}
async function findAll() {
  return await prisma.playlist.findMany({ orderBy: { playlist_id: "asc" } });
}
async function findById(playlist_id, usuario_id) {
  return await prisma.playlist.findUnique({
    where: { playlist_id_usuario_id: { playlist_id, usuario_id } },
  });
}
async function update(playlist_id, usuario_id, data) {
  return await prisma.playlist.update({
    where: { playlist_id_usuario_id: { playlist_id, usuario_id } },
    data,
  });
}
async function remove(playlist_id, usuario_id) {
  return await prisma.playlist.delete({
    where: { playlist_id_usuario_id: { playlist_id, usuario_id } },
  });
}

module.exports = { create, findAll, findById, update, remove };

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function create(data) {
  return await prisma.musica.create({ data }).artista;
}
async function findAll() {
  return await prisma.musica.findMany({ orderBy: { id: "asc" } });
}
async function findById(id) {
  return await prisma.musica.findUnique({ where: { id } });
}
async function update(id, data) {
  return await prisma.musica.update({ where: { id }, data });
}
async function remove(id) {
  return await prisma.musica.delete({ where: { id } });
}

module.exports = { create, findAll, findById, update, remove };

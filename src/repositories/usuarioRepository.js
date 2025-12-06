const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function create(data) {
  return await prisma.usuario.create({ data });
}
async function findAll() {
  return await prisma.usuario.findMany({ orderBy: { id: "asc" } });
}
async function findById(id) {
  return await prisma.usuario.findUnique({ where: { id } });
}
async function update(id, data) {
  return await prisma.usuario.update({ where: { id }, data });
}
async function remove(id) {
  return await prisma.usuario.delete({ where: { id } });
}

module.exports = { create, findAll, findById, update, remove };

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function create(data) {
  return await prisma.artista.create({ data });
}

async function findAll() {
  return await prisma.artista.findMany({ orderBy: { id: "asc" } });
}

async function findById(id) {
  return await prisma.artista.findUnique({ where: { id } });
}

async function update(id, data) {
  return await prisma.artista.update({ where: { id }, data });
}

async function remove(id) {
  return await prisma.artista.delete({ where: { id } });
}

module.exports = { create, findAll, findById, update, remove };

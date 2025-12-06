const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const musicas = await prisma.musica.findMany({
    include: { artista: true },
  });

  console.table(musicas.map(m => ({
    id: m.id,
    titulo: m.titulo,
    artista: m.artista.nome
  })));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

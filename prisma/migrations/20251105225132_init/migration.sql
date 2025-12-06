-- CreateTable
CREATE TABLE "Artista" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "nacionalidade" TEXT,

    CONSTRAINT "Artista_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Playlist" (
    "playlist_id" SERIAL NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "nome" TEXT NOT NULL,
    "data_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Playlist_pkey" PRIMARY KEY ("playlist_id")
);

-- CreateTable
CREATE TABLE "Musica" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "duracao_segundos" INTEGER NOT NULL,
    "artista_id" INTEGER NOT NULL,

    CONSTRAINT "Musica_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MusicaPlaylist" (
    "musica_id" INTEGER NOT NULL,
    "playlist_id" INTEGER NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "ordem_na_playlist" INTEGER NOT NULL,

    CONSTRAINT "MusicaPlaylist_pkey" PRIMARY KEY ("musica_id","playlist_id","usuario_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Artista_nome_key" ON "Artista"("nome");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_username_key" ON "Usuario"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "MusicaPlaylist_playlist_id_usuario_id_ordem_na_playlist_key" ON "MusicaPlaylist"("playlist_id", "usuario_id", "ordem_na_playlist");

-- AddForeignKey
ALTER TABLE "Playlist" ADD CONSTRAINT "Playlist_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Musica" ADD CONSTRAINT "Musica_artista_id_fkey" FOREIGN KEY ("artista_id") REFERENCES "Artista"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MusicaPlaylist" ADD CONSTRAINT "MusicaPlaylist_musica_id_fkey" FOREIGN KEY ("musica_id") REFERENCES "Musica"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MusicaPlaylist" ADD CONSTRAINT "MusicaPlaylist_playlist_id_fkey" FOREIGN KEY ("playlist_id") REFERENCES "Playlist"("playlist_id") ON DELETE CASCADE ON UPDATE CASCADE;

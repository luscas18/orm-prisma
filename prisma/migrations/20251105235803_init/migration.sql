/*
  Warnings:

  - The primary key for the `Playlist` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "public"."MusicaPlaylist" DROP CONSTRAINT "MusicaPlaylist_playlist_id_fkey";

-- AlterTable
ALTER TABLE "Playlist" DROP CONSTRAINT "Playlist_pkey",
ADD CONSTRAINT "Playlist_pkey" PRIMARY KEY ("playlist_id", "usuario_id");

-- AddForeignKey
ALTER TABLE "MusicaPlaylist" ADD CONSTRAINT "MusicaPlaylist_playlist_id_usuario_id_fkey" FOREIGN KEY ("playlist_id", "usuario_id") REFERENCES "Playlist"("playlist_id", "usuario_id") ON DELETE CASCADE ON UPDATE CASCADE;

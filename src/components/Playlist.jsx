import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Card from "./Card";
import {
  MdDelete,
  MdAdd,
  MdClose,
  MdFolderSpecial,
  MdMusicNote,
  MdQueueMusic,
} from "react-icons/md";
import { IoSparklesOutline } from "react-icons/io5";

const Playlist = () => {
  const songs = useSelector((state) => state.playlist);
  const [customPlaylists, setCustomPlaylists] = useState(() => {
    const saved = localStorage.getItem("customPlaylists");
    return saved ? JSON.parse(saved) : [];
  });
  const [newPlaylistTitle, setNewPlaylistTitle] = useState("");
  const [isCreatingModal, setIsCreatingModal] = useState(false);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [songToAssign, setSongToAssign] = useState(null);

  useEffect(() => {
    localStorage.setItem("customPlaylists", JSON.stringify(customPlaylists));
  }, [customPlaylists]);

  const handleCreatePlaylist = (event) => {
    event.preventDefault();
    const name = newPlaylistTitle.trim();
    if (!name) return;
    setCustomPlaylists((previous) => [
      ...previous,
      { id: Date.now(), name, tracks: [] },
    ]);
    setNewPlaylistTitle("");
    setIsCreatingModal(false);
  };

  const handleDeletePlaylist = (id) => {
    setCustomPlaylists((previous) => previous.filter((playlist) => playlist.id !== id));
    if (selectedPlaylistId === id) setSelectedPlaylistId(null);
  };

  const handleAddSongToPlaylist = (playlistId) => {
    if (!songToAssign) return;
    setCustomPlaylists((previous) =>
      previous.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;
        if (playlist.tracks.some((track) => track.songIndex === songToAssign.songIndex)) {
          return playlist;
        }
        return { ...playlist, tracks: [...playlist.tracks, songToAssign] };
      }),
    );
    setSongToAssign(null);
  };

  const activePlaylist = customPlaylists.find(
    (playlist) => playlist.id === selectedPlaylistId,
  );
  const totalPlaylistTracks = customPlaylists.reduce(
    (total, playlist) => total + playlist.tracks.length,
    0,
  );

  return (
    <div className="min-h-screen px-4 pb-12 pt-24 text-white sm:px-6 md:pt-28 lg:px-[3vw]">
      <div className="flex w-full flex-col gap-8 md:gap-10">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-fuchsia-950/80 via-zinc-900 to-zinc-950 p-6 shadow-2xl sm:p-9 lg:p-11">
          <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-rose-500/15 blur-3xl" />
          <div className="absolute -bottom-48 right-1/4 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rose-300">
                <IoSparklesOutline />
                Your music, your rules
              </span>
              <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
                Your library<span className="text-rose-400">.</span>
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400 sm:text-base">
                Build a home for every mood. Collect tracks in your queue and
                shape them into playlists worth coming back to.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCreatingModal((open) => !open)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rose-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-rose-950/40 transition hover:-translate-y-0.5 hover:bg-rose-400"
            >
              {isCreatingModal ? <MdClose className="text-lg" /> : <MdAdd className="text-xl" />}
              {isCreatingModal ? "Close" : "Create playlist"}
            </button>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
              <span className="block text-2xl font-bold">{customPlaylists.length}</span>
              <span className="mt-0.5 block text-xs text-zinc-400">playlists</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
              <span className="block text-2xl font-bold">{totalPlaylistTracks}</span>
              <span className="mt-0.5 block text-xs text-zinc-400">tracks collected</span>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md sm:col-span-1">
              <span className="block text-2xl font-bold">{songs.length}</span>
              <span className="mt-0.5 block text-xs text-zinc-400">in your queue</span>
            </div>
          </div>
        </section>

        {isCreatingModal && (
          <section className="rounded-2xl border border-rose-400/20 bg-zinc-900/80 p-5 shadow-xl sm:p-6">
            <div className="mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-300">
                Start a new collection
              </p>
              <h2 className="mt-1 text-lg font-bold">Name your playlist</h2>
            </div>
            <form onSubmit={handleCreatePlaylist} className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="e.g. Late night drive"
                value={newPlaylistTitle}
                onChange={(event) => setNewPlaylistTitle(event.target.value)}
                autoFocus
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-rose-400/50"
              />
              <button
                type="submit"
                disabled={!newPlaylistTitle.trim()}
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create playlist
              </button>
            </form>
          </section>
        )}

        {songToAssign && (
          <section className="rounded-2xl border border-rose-400/20 bg-rose-950/15 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-300">
                  Add to collection
                </p>
                <h2 className="mt-1 text-lg font-bold">
                  Choose a playlist for “{songToAssign.name}”
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSongToAssign(null)}
                aria-label="Close playlist selector"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <MdClose />
              </button>
            </div>
            {customPlaylists.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {customPlaylists.map((playlist) => (
                  <button
                    key={playlist.id}
                    type="button"
                    onClick={() => handleAddSongToPlaylist(playlist.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-white"
                  >
                    <MdFolderSpecial className="text-rose-300" />
                    {playlist.name}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-zinc-400">
                Create a playlist first, then add this track to it.
              </p>
            )}
          </section>
        )}

        <section className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Curated by you
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Playlists
              </h2>
            </div>
            {customPlaylists.length > 0 && (
              <span className="pb-1 text-xs text-zinc-500">
                Select a playlist to view its tracks
              </span>
            )}
          </div>
          {customPlaylists.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {customPlaylists.map((playlist, position) => {
                const isSelected = selectedPlaylistId === playlist.id;
                const artwork = playlist.tracks.slice(0, 4);
                return (
                  <article
                    key={playlist.id}
                    className={`group overflow-hidden rounded-2xl border bg-zinc-900/70 transition duration-200 hover:-translate-y-1 hover:shadow-2xl ${
                      isSelected
                        ? "border-rose-400/50 shadow-xl shadow-rose-950/20"
                        : "border-white/[0.08] hover:border-white/20"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() =>
                        setSelectedPlaylistId(isSelected ? null : playlist.id)
                      }
                      className="relative block w-full text-left"
                    >
                      <div className="relative aspect-[1.8] overflow-hidden bg-gradient-to-br from-rose-950 via-zinc-800 to-indigo-950">
                        {artwork.length > 0 ? (
                          <div className="grid h-full grid-cols-2 grid-rows-2 gap-0.5 opacity-90 transition duration-500 group-hover:scale-[1.03]">
                            {artwork.map((track) => (
                              <img
                                key={track.songIndex}
                                src={track.image}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="absolute inset-0 grid place-items-center text-white/20">
                            <MdFolderSpecial className="text-7xl" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-white/80 backdrop-blur">
                          Mix {String(position + 1).padStart(2, "0")}
                        </span>
                        <span className="absolute bottom-4 left-4 right-4 truncate text-xl font-bold text-white">
                          {playlist.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3.5">
                        <span className="text-xs text-zinc-400">
                          {playlist.tracks.length}{" "}
                          {playlist.tracks.length === 1 ? "track" : "tracks"}
                        </span>
                        <span className="text-xs font-semibold text-rose-300">
                          {isSelected ? "Close" : "View playlist"}
                        </span>
                      </div>
                    </button>
                    <div className="flex justify-end border-t border-white/[0.06] px-3 py-2">
                      <button
                        type="button"
                        onClick={() => handleDeletePlaylist(playlist.id)}
                        aria-label={`Delete ${playlist.name}`}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-500 transition hover:bg-red-500/10 hover:text-red-300"
                      >
                        <MdDelete className="text-base" />
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-white/10 bg-white/[0.02] px-6 py-12 text-center sm:py-16">
              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-rose-400/15 bg-rose-500/10 text-rose-300">
                <MdFolderSpecial className="text-3xl" />
              </div>
              <h3 className="mt-5 text-xl font-bold">Your next favorite mix starts here</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                Create your first playlist, then add tracks from your queue to make it yours.
              </p>
              <button
                type="button"
                onClick={() => setIsCreatingModal(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20"
              >
                <MdAdd className="text-lg" />
                Create your first playlist
              </button>
            </div>
          )}
        </section>

        {activePlaylist && (
          <section className="rounded-2xl border border-rose-400/20 bg-white/[0.025] p-4 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-500/10 text-rose-300">
                  <MdFolderSpecial className="text-2xl" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.17em] text-rose-300">
                    Playlist
                  </p>
                  <h3 className="truncate text-lg font-bold">{activePlaylist.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlaylistId(null)}
                aria-label="Close playlist"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <MdClose />
              </button>
            </div>
            {activePlaylist.tracks.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {activePlaylist.tracks.map((song) => (
                  <div
                    key={song.songIndex}
                    className="rounded-2xl border border-white/[0.07] bg-black/20 p-1.5"
                  >
                    <Card
                      name={song.name}
                      image={song.image}
                      singer={song.singer}
                      songIndex={song.songIndex}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-black/15 px-5 py-8 text-center">
                <MdMusicNote className="mx-auto text-3xl text-zinc-600" />
                <p className="mt-2 text-sm text-zinc-400">
                  This playlist is ready for its first track.
                </p>
              </div>
            )}
          </section>
        )}

        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Build a new mix
              </p>
              <h2 className="mt-1 flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
                <MdQueueMusic className="text-rose-300" />
                Your queue
              </h2>
            </div>
            <span className="pb-1 text-xs text-zinc-500">
              {songs.length} {songs.length === 1 ? "track" : "tracks"}
            </span>
          </div>
          {songs.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {songs.map((song) => (
                <div
                  key={song.songIndex}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5"
                >
                  <Card
                    name={song.name}
                    image={song.image}
                    singer={song.singer}
                    songIndex={song.songIndex}
                  />
                  {customPlaylists.length > 0 && (
                    <div className="flex justify-end px-2 pb-1 pt-2">
                      <button
                        type="button"
                        onClick={() => setSongToAssign(song)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/20 px-3 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/10"
                      >
                        <MdAdd className="text-base" />
                        Add to playlist
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-zinc-400">
                <MdQueueMusic className="text-2xl" />
              </div>
              <div>
                <h3 className="font-bold text-zinc-200">Queue up some inspiration</h3>
                <p className="mt-1 text-sm text-zinc-500">
                  Add tracks from Home or Explore, then collect them in a playlist.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Playlist;

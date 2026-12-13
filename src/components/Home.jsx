import React, { useContext, useState } from "react";
import { songsData } from "../content";
import { datacontext } from "../context/UserContext";
import { FaPause, FaPlay } from "react-icons/fa";
import { MdOutlineSkipPrevious, MdSkipNext } from "react-icons/md";
import { IoSparklesOutline } from "react-icons/io5";
import Card from "./Card";

const Home = () => {
  const { nextsong, prevsong, playingsong, playsong, pausesong, index, setindex } =
    useContext(datacontext);
  const [showAllSongs, setShowAllSongs] = useState(false);
  const currentSong = songsData[index];
  const featuredSongs = [songsData[7], songsData[12], songsData[16], songsData[20]];
  const playSong = (songIndex) => {
    setindex(songIndex);
    playsong();
  };

  return (
    <div className="min-h-screen px-4 pb-12 pt-24 text-white sm:px-6 md:pt-28 lg:px-[3vw]">
      <div className="flex w-full flex-col gap-10 md:gap-14">
        <section
          className="relative isolate min-h-[25rem] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-2xl sm:min-h-[29rem]"
          aria-label="Featured track"
        >
          <img
            src={currentSong.image}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
          <div className="flex min-h-[25rem] flex-col justify-between p-6 sm:min-h-[29rem] sm:p-10 lg:p-12">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.19em] text-zinc-200 backdrop-blur-md">
                <IoSparklesOutline className="text-rose-300" />
                Your listening room
              </span>
              <span className="hidden text-xs font-medium tracking-wide text-white/60 sm:block">
                ISB MUSIC · FEATURED TRACK
              </span>
            </div>

            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:gap-8">
              <div className="relative shrink-0">
                <img
                  src={currentSong.image}
                  alt={`${currentSong.name} cover`}
                  className={`h-36 w-36 rounded-2xl border border-white/20 object-cover shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:h-52 sm:w-52 ${
                    playingsong ? "animate-spin [animation-duration:18s]" : ""
                  }`}
                />
                <span className="absolute -bottom-3 -right-3 grid h-10 w-10 place-items-center rounded-full border-4 border-zinc-950 bg-rose-500 text-white shadow-lg">
                  <IoSparklesOutline />
                </span>
              </div>
              <div className="min-w-0 pb-1">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-300">
                  A track for this moment
                </p>
                <h1 className="mt-3 max-w-3xl break-words text-4xl font-black leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                  {currentSong.name}
                </h1>
                <p className="mt-3 truncate text-base font-medium text-zinc-200 sm:text-lg">
                  {currentSong.singer}
                  <span className="mx-2 text-white/30">·</span>
                  <span className="text-zinc-400">{currentSong.category}</span>
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={playingsong ? pausesong : playsong}
                    className="inline-flex items-center gap-2.5 rounded-full bg-rose-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-950/50 transition hover:-translate-y-0.5 hover:bg-rose-400"
                    aria-label={playingsong ? "Pause featured track" : "Play featured track"}
                  >
                    {playingsong ? <FaPause /> : <FaPlay className="text-xs" />}
                    {playingsong ? "Pause" : "Play now"}
                  </button>
                  <button
                    type="button"
                    onClick={prevsong}
                    aria-label="Previous track"
                    className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/25 text-xl text-white transition hover:border-white/40 hover:bg-white/10"
                  >
                    <MdOutlineSkipPrevious />
                  </button>
                  <button
                    type="button"
                    onClick={nextsong}
                    aria-label="Next track"
                    className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-black/25 text-xl text-white transition hover:border-white/40 hover:bg-white/10"
                  >
                    <MdSkipNext />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-400">
                A good place to start
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Made for your mood
              </h2>
            </div>
            <span className="pb-1 text-xs text-zinc-500">A few handpicked tracks</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {featuredSongs.map((song, songPosition) => (
              <button
                key={song.id}
                type="button"
                onClick={() => playSong(song.id - 1)}
                className="group min-w-0 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2 text-left transition hover:-translate-y-1 hover:border-rose-400/25 hover:bg-white/[0.055] sm:p-3"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <img
                    src={song.image}
                    alt={`${song.name} cover`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-rose-500 text-white opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
                    <FaPlay className="ml-0.5 text-xs" />
                  </span>
                </div>
                <span className="mt-3 block truncate text-sm font-bold text-white">
                  {song.name}
                </span>
                <span className="mt-1 block truncate text-xs text-zinc-500">
                  {song.singer}
                </span>
                <span className="mt-3 block truncate text-[0.6rem] font-bold uppercase tracking-[0.16em] text-rose-300/80">
                  {songPosition % 2 === 0 ? "Keep the vibe" : song.category}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Your collection
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                Popular in your library
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllSongs((showAll) => !showAll)}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-rose-400/30 hover:text-rose-300"
            >
              {showAllSongs ? "Show fewer" : `Browse all ${songsData.length}`}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {(showAllSongs ? songsData : songsData.slice(0, 6)).map((song) => (
              <div
                key={song.id}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5 transition hover:border-rose-400/20 hover:bg-white/[0.045]"
              >
                <Card
                  name={song.name}
                  image={song.image}
                  singer={song.singer}
                  songIndex={song.id - 1}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

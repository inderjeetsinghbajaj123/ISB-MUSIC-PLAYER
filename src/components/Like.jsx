import React from "react";
import { useSelector } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { IoSparklesOutline } from "react-icons/io5";
import Card from "./Card";

const Like = () => {
  const likedSongs = useSelector((state) => state.liked || []);
  const featuredSong = likedSongs[0];

  return (
    <div className="min-h-screen px-4 pb-12 pt-24 text-white sm:px-6 md:pt-28 lg:px-[3vw]">
      <div className="flex w-full flex-col gap-8 md:gap-10">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-rose-950 via-zinc-900 to-zinc-950 p-6 sm:p-9 lg:p-11">
          {featuredSong && (
            <img
              src={featuredSong.image}
              alt=""
              className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
            />
          )}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/45 to-transparent" />
          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-5 sm:gap-7">
              <div className="grid h-28 w-28 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose-400 via-pink-600 to-purple-800 shadow-[0_20px_55px_rgba(136,19,55,0.38)] sm:h-44 sm:w-44">
                {featuredSong ? (
                  <img
                    src={featuredSong.image}
                    alt={`${featuredSong.name} cover`}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                ) : (
                  <FaHeart className="text-4xl text-white/90 sm:text-6xl" />
                )}
              </div>
              <div className="pb-1">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-rose-200">
                  <IoSparklesOutline />
                  Your collection
                </span>
                <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                  Liked songs
                </h1>
                <p className="mt-2 text-sm text-zinc-300">
                  A collection that sounds like you.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/25 px-5 py-3 backdrop-blur-md">
              <span className="block text-2xl font-bold text-white">
                {String(likedSongs.length).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block text-xs font-medium text-zinc-400">
                {likedSongs.length === 1 ? "saved track" : "saved tracks"}
              </span>
            </div>
          </div>
        </section>

        {likedSongs.length > 0 ? (
          <section className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Saved for another listen
                </p>
                <h2 className="mt-1 text-xl font-bold sm:text-2xl">Your favorites</h2>
              </div>
              <span className="pb-1 text-xs text-zinc-500">Tap a track to play</span>
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {likedSongs.map((song, position) => (
                <div
                  key={song.songIndex}
                  className="relative rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5 transition hover:border-rose-400/25 hover:bg-white/[0.045]"
                >
                  <span className="pointer-events-none absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 text-[0.65rem] font-bold tabular-nums text-zinc-500 sm:block">
                    {String(position + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:pl-8">
                    <Card
                      name={song.name}
                      image={song.image}
                      singer={song.singer}
                      songIndex={song.songIndex}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-white/10 bg-white/[0.02] px-6 py-12 text-center sm:py-16">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-rose-400/15 bg-rose-500/10 text-rose-300">
              <FaRegHeart className="text-2xl" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">Make this space yours</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
              When a track feels right, tap its heart. Your favorite songs will be waiting here.
            </p>
          </section>
        )}
      </div>
    </div>
  );
};

export default Like;

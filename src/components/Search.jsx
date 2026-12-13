import React, { useMemo, useState } from "react";
import { songsData } from "../content";
import Card from "./Card";
import { FaSearch } from "react-icons/fa";
import { MdOutlineMusicOff } from "react-icons/md";
import { IoClose } from "react-icons/io5";

const Search = () => {
  const [query, setQuery] = useState("");
  const searchTerm = query.trim().toLowerCase();

  const filteredSongs = useMemo(() => {
    if (!searchTerm) return [];
    return songsData.filter((song) =>
      `${song.name} ${song.singer} ${song.category}`
        .toLowerCase()
        .includes(searchTerm),
    );
  }, [searchTerm]);

  const quickSearches = ["Punjabi", "Bollywood", "Karan Aujla", "English"];

  return (
    <div className="w-full min-h-screen bg-transparent px-4 sm:px-6 lg:px-[3vw] pt-24 md:pt-28 pb-12 text-white">
      <div className="flex w-full flex-col gap-8">
        <section>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-400">
            Find your next favorite
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
            Explore the sound.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
            Search across tracks, artists, and genres. Pick a result to play it
            or add it to your queue.
          </p>
        </section>

        <div className="relative">
          <FaSearch
            aria-hidden="true"
            className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-zinc-500"
          />
          <input
            type="search"
            aria-label="Search tracks, artists, or genres"
            placeholder="Try a track, artist, or genre..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-zinc-900/80 py-4 pl-14 pr-14 text-sm text-white shadow-xl outline-none transition placeholder:text-zinc-600 focus:border-rose-400/50 focus:ring-4 focus:ring-rose-500/10 sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <IoClose />
            </button>
          )}
        </div>

        {!searchTerm ? (
          <section className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Quick discovery</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Jump into a genre or artist people love.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {quickSearches.map((term) => (
                  <button
                    type="button"
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-zinc-300 transition hover:border-rose-400/30 hover:bg-rose-500/10 hover:text-rose-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {songsData.slice(0, 4).map((song) => (
                <div
                  key={song.id}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-1.5 transition hover:border-rose-400/20"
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
        ) : filteredSongs.length > 0 ? (
          <section className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-bold">Search results</h2>
              <span className="text-xs text-zinc-500">
                {filteredSongs.length} {filteredSongs.length === 1 ? "track" : "tracks"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {filteredSongs.map((song) => (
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
        ) : (
          <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-6">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.04] text-zinc-500">
              <MdOutlineMusicOff className="text-2xl" />
            </div>
            <div>
              <h2 className="font-bold text-zinc-200">No matches yet</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Nothing found for “{query}”. Try another artist, genre, or title.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;

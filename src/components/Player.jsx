import React, { useContext, useEffect, useState } from "react";
import { datacontext } from "../context/UserContext";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa6";
import { MdOutlineSkipPrevious } from "react-icons/md";
import { MdSkipNext } from "react-icons/md";
import { TbArrowsShuffle, TbRepeat, TbRepeatOnce } from "react-icons/tb";
import {
  TbArrowsMaximize,
  TbPictureInPicture,
  TbVolume2,
  TbVolumeOff,
  TbX,
} from "react-icons/tb";
import { IoHeartOutline, IoHeartSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { AddLiked, RemoveLiked } from "../redux/LikedSlice";
import { songsData } from "../content";

const Player = () => {
  const {
    audioRef,
    playingsong,
    playsong,
    pausesong,
    nextsong,
    prevsong,
    index,
    shuffle,
    toggleshuffle,
    repeatMode,
    cyclerepeatmode,
  } = useContext(datacontext);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progressIndex, setProgressIndex] = useState(index);
  const [volume, setVolume] = useState(audioRef.current?.volume ?? 1);
  const [previousVolume, setPreviousVolume] = useState(1);
  const [isMiniPlayer, setIsMiniPlayer] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const dispatch = useDispatch();
  const likedSongs = useSelector((state) => state.liked || []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const syncProgress = () => {
      setCurrentTime(audio.currentTime || 0);
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setProgressIndex(index);
    };

    audio.addEventListener("timeupdate", syncProgress);
    audio.addEventListener("loadedmetadata", syncProgress);
    audio.addEventListener("durationchange", syncProgress);
    return () => {
      audio.removeEventListener("timeupdate", syncProgress);
      audio.removeEventListener("loadedmetadata", syncProgress);
      audio.removeEventListener("durationchange", syncProgress);
    };
  }, [audioRef, index]);

  useEffect(() => {
    if (!isFullScreen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsFullScreen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isFullScreen]);

  const formatTime = (time) =>
    `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;

  const seek = (event) => {
    const nextTime = Number(event.target.value);
    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const changeVolume = (event) => {
    const nextVolume = Number(event.target.value);
    audioRef.current.volume = nextVolume;
    setVolume(nextVolume);
    if (nextVolume > 0) setPreviousVolume(nextVolume);
  };

  const toggleMute = () => {
    if (volume > 0) {
      setPreviousVolume(volume);
      audioRef.current.volume = 0;
      setVolume(0);
    } else {
      const restoredVolume = previousVolume || 1;
      audioRef.current.volume = restoredVolume;
      setVolume(restoredVolume);
    }
  };

  const visibleTime = progressIndex === index ? currentTime : 0;
  const visibleDuration = progressIndex === index ? duration : 0;

  if (!songsData || !songsData[index]) return null;
  const song = songsData[index];
  const isLiked = likedSongs.some((likedSong) => likedSong.songIndex === index);

  const toggleLike = () => {
    if (isLiked) {
      dispatch(RemoveLiked(index));
      return;
    }

    dispatch(
      AddLiked({
        name: song.name,
        image: song.image,
        singer: song.singer,
        songIndex: index,
      }),
    );
  };

  const renderProgress = (className = "player-progress") => (
    <div className={className}>
      <span>{formatTime(visibleTime)}</span>
      <input
        aria-label="Seek through track"
        type="range"
        min="0"
        max={visibleDuration || 0}
        step="0.1"
        value={Math.min(visibleTime, visibleDuration || 0)}
        onChange={seek}
        disabled={!visibleDuration}
        style={{ "--progress": `${visibleDuration ? (visibleTime / visibleDuration) * 100 : 0}%` }}
      />
      <span>{formatTime(visibleDuration)}</span>
    </div>
  );

  const renderPlaybackControls = () => (
    <div className="player-controls">
      <button
        type="button"
        className={`player-control player-mode-control${shuffle ? " is-enabled" : ""}`}
        onClick={toggleshuffle}
        aria-label={shuffle ? "Turn shuffle off" : "Turn shuffle on"}
        aria-pressed={shuffle}
        title={shuffle ? "Shuffle on" : "Shuffle off"}
      >
        <TbArrowsShuffle />
      </button>
      <button type="button" className="player-control" onClick={prevsong} aria-label="Previous track">
        <MdOutlineSkipPrevious />
      </button>
      <button
        type="button"
        className="player-play"
        onClick={playingsong ? pausesong : playsong}
        aria-label={playingsong ? "Pause" : "Play"}
      >
        {playingsong ? <FaPause /> : <FaPlay />}
      </button>
      <button type="button" className="player-control" onClick={nextsong} aria-label="Next track">
        <MdSkipNext />
      </button>
      <button
        type="button"
        className={`player-control player-mode-control${repeatMode !== "off" ? " is-enabled" : ""}`}
        onClick={cyclerepeatmode}
        aria-label={`Repeat ${repeatMode === "off" ? "off" : repeatMode === "one" ? "current track" : "all tracks"}`}
        aria-pressed={repeatMode !== "off"}
        title={`Repeat ${repeatMode === "off" ? "off" : repeatMode === "one" ? "current track" : "all tracks"}`}
      >
        {repeatMode === "one" ? <TbRepeatOnce /> : <TbRepeat />}
        {repeatMode === "one" && <span className="player-repeat-indicator">1</span>}
      </button>
    </div>
  );

  const renderVolume = () => (
    <div className="player-volume">
      <button
        type="button"
        className="player-utility-button"
        onClick={toggleMute}
        aria-label={volume === 0 ? "Unmute" : "Mute"}
        title={volume === 0 ? "Unmute" : "Mute"}
      >
        {volume === 0 ? <TbVolumeOff /> : <TbVolume2 />}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={changeVolume}
        aria-label="Volume"
        style={{ "--volume": `${volume * 100}%` }}
      />
    </div>
  );

  return (
    <>
    {isFullScreen && (
      <div className="player-fullscreen" role="dialog" aria-modal="true" aria-label="Full screen music player">
        <img className="player-fullscreen-backdrop" src={song.image} alt="" />
        <div className="player-fullscreen-shade" />
        <button
          type="button"
          className="player-fullscreen-close"
          onClick={() => setIsFullScreen(false)}
          aria-label="Close full screen player"
        >
          <TbX />
        </button>
        <div className="player-fullscreen-content">
          <p className="player-fullscreen-eyebrow">NOW PLAYING</p>
          <img
            src={song.image}
            alt={`${song.name} cover`}
            className={`player-fullscreen-art${playingsong ? " is-playing" : ""}`}
          />
          <h2>{song.name}</h2>
          <p className="player-fullscreen-artist">{song.singer}</p>
          {renderProgress("player-progress player-fullscreen-progress")}
          {renderPlaybackControls()}
          <div className="player-fullscreen-volume">{renderVolume()}</div>
        </div>
      </div>
    )}

    <section
      className={`player-dock${isMiniPlayer ? " is-mini" : ""}`}
      aria-label={isMiniPlayer ? "Mini music player" : "Music player"}
    >
      <div className="player-track">
        <div className="player-artwork">
          <img
            src={song.image}
            alt={`${song.name} cover`}
            className={`w-10 h-10 sm:w-12 sm:h-12 md:h-14 md:w-14 rounded-full object-cover shadow-md border border-white/10 transition-all ${
              playingsong ? "animate-spin [animation-duration:8s]" : ""
            }`}
          />
        </div>
        <div className="player-track-copy">
          <div className="player-track-name">{song.name}</div>
          <div className="player-track-artist">{song.singer}</div>
        </div>
        <button
          type="button"
          className={`player-like${isLiked ? " is-liked" : ""}`}
          onClick={toggleLike}
          aria-label={isLiked ? `Unlike ${song.name}` : `Like ${song.name}`}
          aria-pressed={isLiked}
          title={isLiked ? "Remove from liked songs" : "Add to liked songs"}
        >
          {isLiked ? <IoHeartSharp /> : <IoHeartOutline />}
        </button>
      </div>

      {!isMiniPlayer && (
        <div className="player-center">
          {renderPlaybackControls()}
          {renderProgress()}
        </div>
      )}

      <div className="player-utilities">
        {isMiniPlayer && (
          <div className="player-mini-controls">
            <button type="button" className="player-control" onClick={prevsong} aria-label="Previous track">
              <MdOutlineSkipPrevious />
            </button>
            <button
              type="button"
              className="player-play"
              onClick={playingsong ? pausesong : playsong}
              aria-label={playingsong ? "Pause" : "Play"}
            >
              {playingsong ? <FaPause /> : <FaPlay />}
            </button>
            <button type="button" className="player-control" onClick={nextsong} aria-label="Next track">
              <MdSkipNext />
            </button>
          </div>
        )}
        {renderVolume()}
        <button
          type="button"
          className={`player-utility-button${isMiniPlayer ? " is-active" : ""}`}
          onClick={() => setIsMiniPlayer((mini) => !mini)}
          aria-label={isMiniPlayer ? "Expand mini player" : "Switch to mini player"}
          aria-pressed={isMiniPlayer}
          title={isMiniPlayer ? "Expand player" : "Mini player"}
        >
          <TbPictureInPicture />
        </button>
        <button
          type="button"
          className="player-utility-button"
          onClick={() => {
            setIsMiniPlayer(false);
            setIsFullScreen(true);
          }}
          aria-label="Open full screen player"
          title="Full screen player"
        >
          <TbArrowsMaximize />
        </button>
      </div>
    </section>
    </>
  );
};

export default Player;

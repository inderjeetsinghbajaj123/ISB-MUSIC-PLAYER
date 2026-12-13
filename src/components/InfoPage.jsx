import React from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoMusicalNotes } from "react-icons/io5";

const pages = {
  about: {
    label: "Company",
    title: "About ISB Music",
    summary:
      "A personal music player built around the simple joy of finding a song, pressing play, and making a collection your own.",
    sections: [
      {
        title: "A space for your soundtrack",
        paragraphs: [
          "ISB Music Player is a browser-based music experience created by INDERJEET. It brings a curated track library, instant search, playback controls, a listening queue, custom playlists, and liked songs into one responsive interface.",
          "The visual experience takes inspiration from modern streaming libraries: artwork-forward, dark, and designed to keep the music at the center.",
        ],
      },
      {
        title: "What you can do",
        bullets: [
          "Explore tracks by title, artist, or genre and start playback from a result.",
          "Use the persistent player to play, pause, skip, and seek through a track.",
          "Add tracks to your queue, save favorites, and create playlists from queued songs.",
          "Keep liked songs and custom playlists in this browser between visits.",
        ],
      },
      {
        title: "A personal project",
        paragraphs: [
          "This project is intended as a lightweight personal listening interface. It does not currently provide user accounts, subscriptions, collaborative playlists, or a hosted music catalog.",
        ],
      },
    ],
  },
  help: {
    label: "Company",
    title: "Help & feedback",
    summary:
      "A quick guide to finding tracks, controlling playback, and organizing your music in ISB Music Player.",
    sections: [
      {
        title: "Find and play music",
        bullets: [
          "Open Explore and search for a track, artist, or genre. Results update as you type.",
          "Select a track card to start playback. Use the player controls to pause, skip, or seek.",
          "The featured track on Home follows the current playback selection.",
        ],
      },
      {
        title: "Build your library",
        bullets: [
          "Use the queue button on a track card to add or remove a song from your queue.",
          "Use the heart button to save or remove a liked song.",
          "In Library, create a playlist and use “Add to playlist” on a queued track to collect it.",
        ],
      },
      {
        title: "Saved data and troubleshooting",
        paragraphs: [
          "Liked songs and custom playlists are saved in this browser. The queue is held in the current app session and is not restored after a page reload.",
          "If audio does not start, check your device volume and try pressing Play again. Browser or device audio policies may require a direct user interaction before playback.",
        ],
      },
      {
        title: "Feedback",
        paragraphs: [
          "There is no in-app feedback submission service at this time. Feedback should be sent through the project owner’s existing contact or project channel, if one has been provided to you.",
        ],
      },
    ],
  },
  terms: {
    label: "Legal",
    title: "Terms and conditions",
    summary:
      "These terms describe the intended use and current limitations of this personal music player. They are general project information, not legal advice.",
    sections: [
      {
        title: "Using the player",
        paragraphs: [
          "ISB Music Player is provided as a personal listening interface. You are responsible for using the app and any available audio or artwork in accordance with applicable laws and the rights of their respective owners.",
          "Do not use the app to interfere with its operation, attempt unauthorized access, or misuse content or services connected to it.",
        ],
      },
      {
        title: "Availability and changes",
        paragraphs: [
          "Features, bundled tracks, artwork, and availability may change as the project is updated. The app is provided as-is, without a promise of uninterrupted operation or compatibility with every browser or device.",
        ],
      },
      {
        title: "Your local library",
        paragraphs: [
          "Liked songs and custom playlists are stored in the browser’s local storage. Clearing site data or changing browsers or devices may remove or make that data unavailable. The queue is temporary and is not persisted across reloads.",
        ],
      },
      {
        title: "Questions",
        paragraphs: [
          "These terms are a plain-language description of this project and are not a substitute for advice from a qualified legal professional.",
        ],
      },
    ],
  },
  privacy: {
    label: "Legal",
    title: "Privacy policy",
    summary:
      "ISB Music Player has no account system. This page explains the small amount of information the app keeps in your browser to provide its library features.",
    sections: [
      {
        title: "Information stored on your device",
        paragraphs: [
          "Liked songs are saved in browser local storage under the key “likedSongs”. Custom playlists are saved under “customPlaylists”. These values let the app restore those collections when you return using the same browser and site data.",
          "The queue is held in app state for the current session and is not written to local storage.",
        ],
      },
      {
        title: "No account profile",
        paragraphs: [
          "The app does not ask you to register or provide a name, email address, or password to use the player. There is no account profile or cloud library feature in the current app.",
        ],
      },
      {
        title: "Your choices",
        bullets: [
          "Remove liked tracks from the Liked page or clear the “likedSongs” local-storage entry in your browser.",
          "Delete custom playlists in Library or clear the “customPlaylists” local-storage entry.",
          "Clear this site’s browser storage to remove locally saved app data.",
        ],
      },
      {
        title: "Scope",
        paragraphs: [
          "This notice describes the app’s current client-side behavior. Your browser, hosting provider, or deployment platform may separately process technical data according to their own policies.",
        ],
      },
    ],
  },
  cookies: {
    label: "Legal",
    title: "Cookies",
    summary:
      "The app’s saved-library features use browser local storage, not cookies.",
    sections: [
      {
        title: "Cookies used by this player",
        paragraphs: [
          "ISB Music Player does not set cookies for playback, liked songs, or custom playlists in its current implementation.",
        ],
      },
      {
        title: "Local storage",
        paragraphs: [
          "Liked songs and custom playlists are kept in browser local storage so they can be available on a later visit in the same browser. Local storage is separate from cookies and is managed through your browser’s site-data controls.",
        ],
      },
      {
        title: "Browser controls",
        paragraphs: [
          "You can clear the app’s stored data through your browser settings. Doing so removes locally saved likes and custom playlists.",
        ],
      },
    ],
  },
  accessibility: {
    label: "Legal",
    title: "Accessibility",
    summary:
      "The player aims to be comfortable to use across screen sizes, with clear controls and keyboard access where supported.",
    sections: [
      {
        title: "Current interface support",
        bullets: [
          "Responsive page layouts for desktop and mobile screens.",
          "Accessible names on playback, search, and track actions.",
          "Keyboard activation for track-card playback and standard focusable buttons and links.",
          "A persistent player with labeled playback and seek controls.",
        ],
      },
      {
        title: "Ongoing improvements",
        paragraphs: [
          "Accessibility is an ongoing effort. The current interface has not been independently audited or certified against a formal accessibility standard, and some visual or interaction details may still need improvement.",
          "If you encounter a barrier, please share the page and action involved through the project owner’s existing contact or project channel, if available.",
        ],
      },
    ],
  },
};

const InfoPage = () => {
  const { pageId } = useParams();
  const page = pages[pageId];

  if (!page) {
    return (
      <section className="info-page">
        <div className="info-page-shell">
          <p className="info-eyebrow">ISB MUSIC PLAYER</p>
          <h1>Page not found</h1>
          <p className="info-summary">We couldn’t find that information page.</p>
          <Link className="info-back-link" to="/">Back to Home</Link>
        </div>
      </section>
    );
  }

  return (
    <article className="info-page">
      <div className="info-page-shell">
        <Link className="info-back-link" to="/">
          <FaArrowLeft aria-hidden="true" />
          Back to music
        </Link>

        <header className="info-hero">
          <div className="info-hero-icon"><IoMusicalNotes aria-hidden="true" /></div>
          <p className="info-eyebrow">{page.label} · ISB MUSIC PLAYER</p>
          <h1>{page.title}</h1>
          <p className="info-summary">{page.summary}</p>
        </header>

        <div className="info-content">
          {page.sections.map((section, index) => (
            <section className="info-section" key={section.title}>
              <span className="info-section-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <Link className="info-home-link" to="/">
          Return to your listening room
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default InfoPage;

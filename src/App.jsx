import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Search from "./components/Search";
import Playlist from "./components/Playlist";
import Like from "./components/Like";
import Navabar from "./components/Navabar";
import Player from "./components/Player";
import Footer from "./components/Footer";
import InfoPage from "./components/InfoPage";

function App() {
  return (
    <BrowserRouter>
      <Navabar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/playlist" element={<Playlist />} />
          <Route path="/like" element={<Like />} />
          <Route path="/info/:pageId" element={<InfoPage />} />
        </Routes>
      </main>
      <Footer />
      <Player />
    </BrowserRouter>
  );
}

export default App;

import { useState } from "react";

function PlaylistInfo() {
  const [playlist, setPlaylist] = useState({
    name: "Chill Nights",
    mood: "Relaxed",
  });

  function handleChangeName() {
    setPlaylist({
      ...playlist,
      name: "Gym Hype",
    });
  }

  function handleChangeMood() {
    setPlaylist({
      ...playlist,
      mood: "Energized",
    });
  }

  return (
    <section>
      <h2>Playlist Info</h2>
      <p>Name: {playlist.name}</p>
      <p>Mood: {playlist.mood}</p>
      <button onClick={handleChangeName}>Change name</button>
      <button onClick={handleChangeMood}>Change mood</button>
    </section>
  );
}

function PlaylistSongs() {
  const [songs, setSongs] = useState([
    "Midnight Drive",
    "Lo-fi Breeze",
    "Ocean Lights",
  ]);

  function handleAddSong() {
  const newSong = "New Track " + crypto.randomUUID();;
    setSongs([...songs, newSong]);
  }

  function handleRemoveFirstSong() {
    setSongs(songs.filter((_, index) => index !== 0));
  }

  return (
    <section>
      <h2>Songs</h2>
      <ul>
        {songs.map((song) => (
          <li key={song}>{song}</li>
        ))}
      </ul>
      <button onClick={handleAddSong}>Add song</button>
      <button onClick={handleRemoveFirstSong}>Remove first song</button>
    </section>
  );
}

function App() {
  return (
    <div>
      <h1>My Playlist 🎧</h1>
      <PlaylistInfo />
      <hr />
      <PlaylistSongs />
    </div>
  );
}

export default App;
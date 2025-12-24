import { useRef, useState } from "react";
import { songs } from "../data";

function Player() {
  const audioRef = useRef(null);
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % songs.length);
    setIsPlaying(false);
  };

  return (
    <div className="player">
      <h4>{songs[currentSong].title}</h4>

      <audio ref={audioRef} src={songs[currentSong].src} />

      <div className="controls">
        <button onClick={playPause}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button onClick={nextSong}>Next</button>
      </div>
    </div>
  );
}

export default Player;

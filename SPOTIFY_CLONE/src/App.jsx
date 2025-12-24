import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import Player from "./components/Player";
import "./App.css";

function App() {
  return (
    <>
      <div className="container">
        <Sidebar />
        <Main />
      </div>
      <Player />
    </>
  );
}

export default App;

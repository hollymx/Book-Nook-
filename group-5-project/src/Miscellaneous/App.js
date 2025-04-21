import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1> Team Introduction</h1>
        <h3> Laura Miller </h3>
        <p> My hobbies include travelling, hiking and reading! I love reading different genres of fiction and getting lost in a good book!</p>

        <h3>Holly MacLeod</h3>
        <p>My favourite hobby is sewing. I do this because I love clothes!</p>

        <h3>Chloe Abbade</h3>
        <p>Some of my favourite hobbies are reading, writing and gaming- anything that lets me dive into new worlds and stories. Fantasy is my favourite genre, and I love keeping track of what I've read (mostly so I can obsess over it later and recommend it to everyone I know).</p>
        <h3> Tasmina Khanom </h3>
        <p> Some of my hobbies include reading and collecting books, crafting, and puzzles. My favourite genres are classic/epic fantasy, sci-fi, and classic lit. </p>
        
        <h3>Amy Clark</h3>
        <p>My hobbies include reading, running, video games and taking trips in my camper van! I'm currently working my way thorugh the Booker Prize 2025 longlist!</p>
        
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;

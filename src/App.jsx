import React from 'react';
import GameCard from './GameCard'; 
import './App.css';

// Ensure these files exist in your src/assets folder
import eldenRingImg from './assets/elden-ring2086.webp';
import cyberpunkImg from './assets/Cyberpunk.webp';
import hades2Img from './assets/Hades-II-Logo.webp';
import herobg from './assets/ghostofyotei.webp'; 

function App() {
  const trailerLink="https://www.youtube.com/watch?v=F_f6TKEe5Ng";
  const heroLink="https://en.wikipedia.org/wiki/Ghost_of_Y%C5%8Dtei";

  const myGames = [
    { 
      id: 1, 
      title: "Elden Ring", 
      image: eldenRingImg, 
      info: "An expansive action RPG set in the Lands Between.", 
      link: "https://en.wikipedia.org/wiki/Elden_Ring" 
    },
    { 
      id: 2, 
      title: "Cyberpunk 2077", 
      image: cyberpunkImg, 
      info: "An open-world, action-adventure story in Night City.", 
      link: "https://en.wikipedia.org/wiki/Cyberpunk_2077"
    },
    { 
      id: 3, 
      title: "Hades II", 
      image: hades2Img, 
      info: "Battle beyond the Underworld using dark sorcery.",
      link: "https://en.wikipedia.org/wiki/Hades_II" 
    }
  ];

  return (
    <div className="app-container">
      <header className="navbar">
        <h1 className="logo">GAME<span>VAULT</span></h1>
      </header>

      <section 
        className="hero-banner" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 20%, transparent), url(${herobg})` 
        }}
      >
        <div className="hero-content">
          <h2>GHOST OF YOTEI</h2>
          <p>The next chapter in the Ghost saga begins in 1603.</p>
          <div className="hero-buttons">
           <a href={trailerLink} target="_blank" rel="noopener noreferrer">
              <button className="play-button">▶ Watch Trailer</button>
            </a>
           <a href={heroLink} target="_blank" rel="noopener noreferrer">
              <button className="info-button">ⓘ Explore</button>
            </a>
          </div>
        </div>
      </section>

    
      <main className="content-row">
        <h3 className="row-title">Trending Now</h3>
        <div className="game-row">
          {myGames.map(game => (
            <GameCard 
              key={game.id} 
              title={game.title} 
              image={game.image} 
              info={game.info} 
              link={game.link}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
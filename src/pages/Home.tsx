import { Link } from 'react-router-dom';
import { Play, Gamepad2, Boxes, Wrench, Monitor } from 'lucide-react';
import { ProjectCard, asset, projects, type Video } from '../main';
import trailer from '../data/pushcraft-trailer.json';
import showreel from '../data/showreel.json';
import PushcraftShowcase from '../components/PushcraftShowcase';

export default function Home({ onPlay }: { onPlay: (video: Video) => void }) {
  const otherWork = ['interactive-museum', 'prime-press-e-kit', 'mobile-3d-map']
    .map(slug => projects.find(project => project.slug === slug)!);
  return <div className="pushcraft-home">
    <section className="pushcraft-hero">
      <img className="pushcraft-backdrop" src={asset('media/projects/pushcraft-steam-0.jpg')} alt="" fetchPriority="high" />
      <div className="pushcraft-hero-content section">
        <Link className="creator-credit" to="/about"><img src={asset('media/profile/romany-samir-portrait.jpg')} alt="" width="44" height="44" /><span>ROMANY SAMIR <small>Independent game developer · Cairo, Egypt</small></span></Link>
        <p className="game-kicker">MY INDEPENDENT GAME · COMING SOON ON STEAM</p>
        <h1>Push<span>Craft</span><span className="game-title-dot">.</span></h1>
        <p className="game-tagline">Think. Push. Craft. Share.</p>
        <p className="game-intro">One crate can change everything. A 3D puzzle game about clever moves, surprising chain reactions and the worlds you create.</p>
        <div className="game-actions"><a className="button steam-button" href="https://store.steampowered.com/app/5395570/PushCraft/" target="_blank" rel="noreferrer"><Gamepad2 size={20} /> Wishlist on Steam</a><button className="button game-secondary" onClick={() => onPlay(trailer)}><Play size={18} fill="currentColor" /> Watch the trailer</button></div>
        <div className="game-hero-facts"><span><Boxes size={17} /> 163 puzzles & challenges</span><span><Wrench size={17} /> Build & share levels</span><span><Monitor size={17} /> PC · Single-player</span></div>
      </div>
      <span className="hero-bottom-note">DESIGNED & DEVELOPED BY ROMANY SAMIR</span>
    </section>
    <PushcraftShowcase onPlay={onPlay} />
    <section className="game-creator section"><div><p className="game-kicker">THE DEVELOPER</p><h2>I’m Romany.<br />I build things<br /><em>you can play.</em></h2></div><div><p className="large-copy">I’m the independent developer behind PushCraft, bringing together game systems, interactive design and a hands-on approach to building in Unity.</p><p>My journey started with networks and technical support, grew into educational multimedia and technical leadership, and led me to making games and immersive software.</p><div className="game-actions"><Link className="button game-secondary" to="/about">Meet the developer</Link><Link className="game-text-link" to="/resume">View my résumé</Link></div></div></section>
    <section className="section game-other-work"><div className="section-heading"><div><p className="game-kicker">BEYOND PUSHCRAFT</p><h2>A wider world<br />of interactive work.</h2></div><button className="game-text-link" onClick={() => onPlay(showreel)}>Watch my portfolio showreel</button></div><div className="home-work-grid">{otherWork.map(project => <ProjectCard project={project} key={project.slug} />)}</div><Link className="game-text-link" to="/portfolio">Explore all projects</Link></section>
    <section className="game-closing section"><p className="game-kicker">YOUR NEXT PUZZLE IS WAITING</p><h2>Make your next move.</h2><p>Add PushCraft to your wishlist and get notified when it launches.</p><a className="button steam-button" href="https://store.steampowered.com/app/5395570/PushCraft/" target="_blank" rel="noreferrer">Wishlist on Steam</a></section>
  </div>;
}

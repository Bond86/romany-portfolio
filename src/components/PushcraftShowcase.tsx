import { Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asset, type Video } from '../main';
import trailer from '../data/pushcraft-trailer.json';
import ProjectGallery from './ProjectGallery';

export const pushcraftScreenshots = [
  { src: 'media/projects/pushcraft-steam-0.jpg', alt: 'PushCraft gameplay in an industrial puzzle environment', caption: 'Plan the next move.' },
  { src: 'media/projects/pushcraft-steam-3.jpg', alt: 'PushCraft puzzle screenshot from the official Steam gallery', caption: 'Find a new way through.' },
  { src: 'media/projects/pushcraft-steam-6.jpg', alt: 'PushCraft level screenshot from the official Steam gallery', caption: 'Explore interconnected challenges.' },
  { src: 'media/projects/pushcraft-steam-9.jpg', alt: 'PushCraft gameplay screenshot from the official Steam gallery', caption: 'Every move makes a difference.' },
];

export default function PushcraftShowcase({ onPlay }: { onPlay: (video: Video) => void }) {
  return <>
    <section className="section game-trailer-section"><div className="section-heading"><div><p className="game-kicker">SEE IT IN MOTION</p><h2>A little push.<br />A big chain reaction.</h2></div><Link className="game-text-link" to="/projects/pushcraft">Explore PushCraft</Link></div><button className="game-trailer" onClick={() => onPlay(trailer)} aria-label="Play PushCraft official trailer"><img src={asset(trailer.thumbnail)} alt="PushCraft trailer preview" loading="lazy" width="1920" height="1080" /><span className="game-play"><Play size={27} fill="currentColor" /> Watch the trailer</span></button></section>
    <section className="section game-features" aria-label="PushCraft features"><article><span className="game-kicker">THINK</span><h3>163 puzzles & challenges.</h3><p>Study the board, plan your route and deliver the cargo. Revisit your favourite levels to improve your step count and earn three stars.</p></article><article><span className="game-kicker">PUSH</span><h3>Small moves. Big consequences.</h3><p>Experiment with ice, lava, minecarts, portals and switches. Discover how one interaction can transform the whole puzzle.</p></article><article><span className="game-kicker">CRAFT & SHARE</span><h3>Your ideas. Your levels.</h3><p>Build in the integrated level editor, test your creations and share them with friends or through Steam Workshop.</p></article></section>
    <section className="section game-screenshots"><div className="section-heading"><div><p className="game-kicker">A CLOSER LOOK</p><h2>Inside PushCraft.</h2></div><p>Gameplay screenshots from the official Steam gallery.<br />Select an image to explore it.</p></div><ProjectGallery items={pushcraftScreenshots} /></section>
  </>;
}

import { Link } from 'react-router-dom';
import { ProjectCard, projects, type Video } from '../main';
import showreel from '../data/showreel.json';

export default function OtherWork({ onPlay }: { onPlay: (video: Video) => void }) {
  const selected = projects.filter(project => project.slug !== 'pushcraft');
  return <section className="section game-other-work" id="other-work">
    <div className="section-heading">
      <div><p className="game-kicker">MORE BY ROMANY SAMIR</p><h2>Beyond the game.<br />Explore my other work.</h2></div>
      <button className="game-text-link" onClick={() => onPlay(showreel)}>Watch my portfolio showreel</button>
    </div>
    <p className="other-work-intro">Museum systems and immersive experiences. Educational platforms and games. Interactive maps and software tools.</p>
    <div className="home-work-grid">{selected.map(project => <ProjectCard project={project} key={project.slug} />)}</div>
    <Link className="game-text-link" to="/portfolio">Browse the full portfolio</Link>
  </section>;
}

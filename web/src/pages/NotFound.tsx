import { useEffect } from 'react';
import { Link } from 'react-router';
import { PaperPlane, Smiley, Sparkle, Starburst } from '../components/Doodles';
import { LinkButton, SketchFrame } from '../components/Kit';
import { BookMockup } from '../components/BookMockup';
import './NotFound.css';

export default function NotFound() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Page not found — theprintmemory';
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="lost wrap">
      {/* The server answers every page URL with the app, so tell search engines to skip this one. */}
      <meta name="robots" content="noindex" />

      <SketchFrame className="lost__frame">
        <div className="lost__scene grid-paper" role="img" aria-label="404">
          <Starburst className="lost__burst" color="var(--yellow)" />
          <svg className="lost__route" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden>
            <path d="M-10 235C130 300 190 60 330 90S520 290 640 200 740 60 810 45" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="3 11" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="lost__digit" aria-hidden>4</span>
          <BookMockup width="clamp(84px, 19vw, 190px)" tilt={-22} spineColor="var(--coral)" className="lost__book">
            <span className="lost__cover"><Sparkle width="34%" /><span className="hand">where am I?</span></span>
          </BookMockup>
          <span className="lost__digit" aria-hidden>4</span>
          <PaperPlane className="lost__plane float" />
          <span className="stamp lost__stamp" aria-hidden>lost in transit</span>
        </div>
      </SketchFrame>

      <h1 className="lost__title">This page wandered <span className="hl">off the map</span></h1>
      <p className="lost__lede">The link may be old or mistyped. Any diaries saved in this browser are still under “My diaries”.</p>

      <div className="lost__actions">
        <LinkButton to="/" size="lg">Take me home</LinkButton>
        <LinkButton to="/templates" size="lg" variant="white">Browse covers</LinkButton>
      </div>
      <p className="lost__more"><Smiley width={24} /> Looking for your drafts? <Link to="/diaries" className="text-link">My diaries</Link></p>
    </div>
  );
}

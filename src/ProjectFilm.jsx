import React, { useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';

export function ProjectFilm({ project, lang, onBack, backLabel }) {
  const video = useRef(null);
  const playButton = useRef(null);
  const [phase, setPhase] = useState('poster');
  const playing = phase === 'film';
  const zh = lang === 'zh';

  function reset(next = 'poster') {
    const el = video.current;
    if (!el?.hasAttribute('src')) return;
    el.pause();
    el.removeAttribute('src');
    el.load();
    setPhase(next);
    requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }

  function play() {
    const el = video.current;
    // Keep playback in the user gesture and leave the film unloaded until then.
    setPhase('film');
    el.src = project.detailVideo;
    el.play()
      .then(() => el.focus({ preventScroll: true }))
      .catch((error) => {
        if (error.name !== 'AbortError') reset('error');
      });
  }

  function handleKey(event) {
    if (event.key !== 'Escape' || !playing || document.fullscreenElement) return;
    event.stopPropagation();
    reset();
  }

  return (
    <div className="cabinet-review">
      <section className="cab-stage" aria-label={project.title[lang]} onKeyDown={handleKey}>
        <button className="back-button" type="button" onClick={onBack}>
          <ChevronLeft size={18} />
          {backLabel}
        </button>
        {!playing && (
          <>
            <div className="cab-scene">
              <img className="film-poster" src={project.detailVideoPoster} fetchPriority="high" alt="" />
            </div>
            <button className="cab-play" type="button" ref={playButton} onClick={play}>
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M6 5.13c0-1.53 1.65-2.5 2.98-1.74l11.2 6.87a2 2 0 0 1 0 3.48l-11.2 6.87A2 2 0 0 1 6 18.87Z" />
              </svg>
              {zh ? '观看影片' : 'Watch the film'}
            </button>
            {phase === 'error' && <span role="alert">{zh ? '影片加载失败，请重试' : 'Unable to load the film. Please try again.'}</span>}
          </>
        )}
        <video ref={video} controls playsInline preload="none" hidden={!playing}
          onEnded={() => reset()} onError={() => reset('error')} />
      </section>
    </div>
  );
}

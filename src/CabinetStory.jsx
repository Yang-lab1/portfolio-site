import React, { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';

export function CabinetStory({ project, lang, onBack, backLabel, children }) {
  const zh = lang === 'zh';
  const [phase, change] = useState('poster');
  const ref = useRef(null),
    playButton = useRef(null);
  const imageRoot = '/portfolio/horizontal-precision-storage/';
  const label = project.title[lang];
  const story = useRef(null);
  useLayoutEffect(() => {
    const root = story.current;
    if (!root) return;
    const blocks = [...root.querySelectorAll('.cab-intro .detail-title, .cab-copy')];
    const signal = root.querySelector('.cab-signal');
    const spot = signal.querySelector('.cab-copy');
    const red = signal.querySelector('.lamp-red');
    const gentle = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0,
      timer = 0,
      pending = false,
      alive = true,
      jumping = location.hash === '#indicator';
    const reset = () => {
      clearTimeout(timer);
      pending = false;
      signal.classList.remove('lit-red');
    };
    const showRed = () => {
      if (!alive || !spot.classList.contains('in-view') || document.hidden) {
        pending = false;
        return;
      }
      signal.classList.add('lit-red');
    };
    function update() {
      frame = 0;
      const vh = innerHeight,
        bar = innerWidth <= 760 ? 52 : 68;
      for (const node of blocks) {
        const rect = node.getBoundingClientRect();
        const inside = Math.min(rect.bottom, vh) - Math.max(rect.top, bar);
        const visible = inside > Math.min(50, rect.height * 0.36);
        const out = rect.top >= vh || rect.bottom <= bar;
        if (visible) node.classList.add('in-view');
        if (out) node.classList.remove('in-view');
        if (node !== spot) continue;
        const bounds = signal.getBoundingClientRect();
        if (bounds.bottom < bar || bounds.top >= vh) {
          reset();
          continue;
        }
        if (out && !signal.classList.contains('lit-red')) reset();
        if (rect.top > vh * 0.8 && !signal.classList.contains('lit-red')) {
          reset();
          continue;
        }
        if (!visible || pending || document.hidden || !red.complete || !red.naturalWidth) continue;
        pending = true;
        timer = setTimeout(showRed, gentle.matches ? 80 : 1900);
      }
    }
    function check() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    root.classList.add('motion-ready');
    const events = ['scroll', 'resize', 'pageshow'];
    events.forEach((n) => window.addEventListener(n, check, { passive: true }));
    document.addEventListener('visibilitychange', check);
    red.addEventListener('load', check);
    const ro = window.ResizeObserver ? new ResizeObserver(check) : null;
    ro?.observe(root);
    if (!jumping) check();
    const jump = jumping
      ? setTimeout(() => {
          const bb = signal.getBoundingClientRect();
          window.scrollTo({
            top: scrollY + bb.top - Math.max(70, (innerHeight - bb.height + 64) / 2),
            behavior: 'instant',
          });
          check();
        }, 330)
      : 0;
    return () => {
      alive = false;
      reset();
      clearTimeout(jump);
      cancelAnimationFrame(frame);
      events.forEach((n) => window.removeEventListener(n, check));
      ro?.disconnect();
      red.removeEventListener('load', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  function reset(next) {
    change(next);
    requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true }));
  }
  function play() {
    const el = ref.current;
    if (!el || phase === 'film') return;
    change('film');
    el.src = project.detailVideo;
    el.play()
      .then(() => el.focus({ preventScroll: true }))
      .catch(() => {
        if (el.isConnected && el.paused && !el.currentTime) reset('error');
      });
  }
  return (
    <main ref={story} className="detail-page cabinet-review" data-project-id={project.id}>
      <section className="cab-stage" aria-label={label}>
        <button className="back-button" type="button" onClick={onBack}>
          <ChevronLeft size={18} />
          {backLabel}
        </button>
        {phase !== 'film' && (
          <>
            <div className="cab-scene">
              <div className="cab-cover">
                <img
                  className="cab-original"
                  src={imageRoot + 'studio.png'}
                  fetchPriority="high"
                  alt={label}
                  width="2048"
                  height="1152"
                />
              </div>
            </div>
            <button
              className="cab-play"
              type="button"
              ref={playButton}
              onClick={play}
              aria-label={zh ? '播放卧式高精度柜演示视频' : 'Play the cabinet film'}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M6 5.13c0-1.53 1.65-2.5 2.98-1.74l11.2 6.87a2 2 0 0 1 0 3.48l-11.2 6.87A2 2 0 0 1 6 18.87Z" />
              </svg>
              {zh ? '观看影片' : 'Watch the film'}
            </button>
            {phase === 'error' && (
              <p role="alert">{zh ? '未能播放，请重试' : 'Could not play the film. Try again.'}</p>
            )}
          </>
        )}
        <video
          hidden={phase !== 'film'}
          ref={ref}
          controls
          preload="none"
          playsInline
          aria-label={label}
          onError={() => reset('error')}
          onEnded={() => reset('poster')}
        />
      </section>
      <section className="detail-hero cab-intro">
        <div className="detail-title">
          <span>{project.type[lang]}</span>
          <h1>{label}</h1>
          <p className="cab-lead">
            {zh
              ? '这台柜子按项目记录车间边角料的重量。操作员双手端着托盘，怎样才能不看屏幕就知道何时停下？'
              : 'The cabinet weighs workshop scrap and logs it by project. With both hands on the tray, how can the operator tell when to stop without checking the screen?'}
          </p>
        </div>
      </section>
      <section className="detail-media-grid detail-media-product cab-gallery">
        <figure className="cab-workshop">
          <img
            src={imageRoot + 'workshop.png'}
            width="2048"
            height="1152"
            alt={
              zh
                ? '车间中的卧式高精度柜，黄色顶盖下方是朝向操作员的斜面'
                : 'The cabinet in the workshop, with a sloped control panel beneath the yellow lid'
            }
          />
        </figure>
        <figure className="cab-panel">
          <img
            src={imageRoot + 'panel.png'}
            width="2560"
            height="1440"
            alt={
              zh
                ? '前面板从左至右设有标签出口、扫码器和刷卡区、显示屏'
                : 'Label outlet on the left, scanner and card reader in the middle, display on the right'
            }
          />
          <div className="cab-copy">
            <h2>{zh ? '站着就能看清屏幕' : 'A display angled up'}</h2>
            <p>
              {zh
                ? '操作面板向上倾斜，朝向站在柜前的人。扫过托盘上的项目码，操作员就能在右侧屏幕上核对项目，再刷卡开盖。'
                : 'The panel tilts up so the display is easy to read while standing. After scanning the code on the tray, the operator checks the project on the right-hand screen and taps a card to open the lid.'}
            </p>
          </div>
        </figure>
        <figure className="cab-load with-worker">
          <img
            src={imageRoot + 'pour.png'}
            alt={
              zh
                ? '操作员站在柜前，双手抬高托盘近端，物料从前沿落入仓口'
                : 'An operator uses both hands to tip scrap into the opening'
            }
            width="2048"
            height="1152"
          />
          <div className="cab-copy">
            <h2>{zh ? '双手留给托盘' : 'Both hands on the tray'}</h2>
            <p>
              {zh
                ? '两根撑杆分列仓口两侧，撑住向后翻起的顶盖。操作员不用腾出手扶盖，可以双手稳住托盘，慢慢倾倒。'
                : 'Two struts hold the lid open, one on each side. The space between them stays clear so the operator can tip the tray with both hands.'}
            </p>
          </div>
        </figure>
        <figure className="cab-signal">
          <div className="lamp-scenes">
            <img
              src={imageRoot + 'lamp-green.png'}
              width="2048"
              height="1152"
              alt={
                zh
                  ? '仓口左后方的指示灯在投料达到限额时由绿转红'
                  : 'The indicator at the back left turns from green to red when the load reaches its limit'
              }
            />
            <img
              className="lamp-red"
              src={imageRoot + 'lamp-red.png'}
              width="2048"
              height="1152"
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="cab-copy">
            <h2>{zh ? '仓口旁的提示灯' : 'A signal in plain sight'}</h2>
            <p>
              {zh ? (
                <>
                  <span className="sentence">屏幕实时显示重量。</span>
                  <span className="sentence">
                    投料达到限额时，仓口左后方的灯<span className="signal-phrase">由绿转红</span>。
                  </span>
                  <span className="sentence">操作员看着物料落下，余光就能看到提示。</span>
                </>
              ) : (
                <>
                  The display shows the weight in real time. Once the load reaches its limit, the light beside
                  the opening turns <span className="signal-phrase">from green to red</span>, in sight of the
                  operator as they pour.
                </>
              )}
            </p>
          </div>
        </figure>
      </section>
      {children}
    </main>
  );
}

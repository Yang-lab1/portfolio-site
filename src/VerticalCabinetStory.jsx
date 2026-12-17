import React, { useLayoutEffect, useRef } from 'react';
import { ChevronLeft } from 'lucide-react';

export function VerticalCabinetStory({ project, lang, onBack, backLabel, children }) {
  const zh = lang === 'zh';
  const root = useRef(null);
  const [workshop, panel, front] = project.gallery;

  useLayoutEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('in-view', entry.isIntersecting);
      }
    }, { threshold: 0.16 });
    root.current.querySelectorAll('.cab-intro .detail-title, .cab-copy').forEach(block => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={root} className="detail-page cabinet-review upright motion-ready" data-project-id={project.id}>
      <section className="cab-stage">
        <button className="back-button" type="button" onClick={onBack}>
          <ChevronLeft size={18} />{backLabel}
        </button>
        <img className="standing-hero" src={workshop} width="1672" height="941" alt={project.title[lang]} fetchPriority="high" />
      </section>
      <section className="detail-hero cab-intro">
        <div className="detail-title">
          <span>{project.type[lang]}</span>
          <h1>{project.title[lang]}</h1>
          <p className="cab-lead">
            {zh
              ? '我把屏幕、刷卡区和扫码器集中在左侧，右侧留给六个仓位。操作员站在柜前，就能对照编号找到投料口。'
              : 'I grouped the screen, card reader and scanner on the left, leaving the right side for six numbered compartments. Operators can find the right inlet without leaving the front of the cabinet.'}
          </p>
        </div>
      </section>
      <section className="detail-media-grid detail-media-product cab-gallery">
        <figure className="upright-use">
          <img src={panel} width="1671" height="941"
            alt={zh ? '操作员在屏幕上轻触 6 号不锈钢选项' : 'The operator selects compartment 6 for stainless steel'} />
        </figure>
        <figure className="upright-door">
          <img src={front} width="2560" height="1440"
            alt={zh ? '六扇编号柜门，每扇门上方各有一个小投料口' : 'Six doors, each with a smaller inlet near the top'} />
          <div className="cab-copy">
            <h2>{zh ? '投料开小口，清运开大门' : 'Small inlets, full doors'}</h2>
            <p>
              {zh
                ? '平时，操作员从柜门上方的小口倒入物料。只有清运时，才需要打开整扇柜门。'
                : 'Operators pour material through the small inlet near the top of each door. The full door opens only for collection.'}
            </p>
          </div>
        </figure>
      </section>
      {children}
    </main>
  );
}

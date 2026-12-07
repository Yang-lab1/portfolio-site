import React from 'react';
import './watch-gallery.css';

// Keep the artwork in the order of the approved portfolio, slides 15–19.
export const watchSlides = [
  [15, 'Xiaomi Smartwatch · CMF Design', '小米手表 · CMF 设计'],
  [16, 'LS11-P Ink Blue colour and material board', 'LS11-P 墨蓝色彩与材料意象板'],
  [17, 'Watch CMF · nine component finishes, front and rear views', '手表 CMF · 正背面及九处部件工艺标注'],
  [18, 'Watch Face & Side Button', '表盘与侧键'],
  [19, 'Signed Limit Samples', '限度样签样'],
].map(([watchSlide, en, zh]) => ({
  watchSlide, src: '/portfolio/xiaomi-watch/' + watchSlide + '-en.webp', label: { en, zh },
}));

export function WatchPanel({ media, lang }) {
  const artwork = lang === 'zh' ? media.src.replace('-en.webp', '-zh.webp') : media.src;
  const src = artwork + '?v=web-gallery';
  return <>
    <a className="watch-ppt-slide" href={src} target="_blank" rel="noreferrer">
      <img src={src} alt={media.label[lang]} width="2880" height="1620"
        loading={media.watchSlide === 15 ? 'eager' : 'lazy'} />
    </a>
    {media.watchSlide === 19 && (
      <div className="detail-media-note">
        <p>{lang === 'zh'
          ? '我对照标准样判断墨蓝色表壳偏深还是偏浅，据此定下量产可接受的深浅范围。'
          : 'I compared the ink-blue cases with the reference sample to set the lightest and darkest shades acceptable for production.'}</p>
      </div>
    )}
  </>;
}

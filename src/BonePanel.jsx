import React from 'react';
import './bone-gallery.css';

const asset = name => '/portfolio/bone-cmf/' + name + '.webp';
const boards = {
  graphite: {
    name: ['Graphite Black', '石墨黑'],
    colour: ['Dark basalt and the curve of a running track echo the wraparound band. Soft charcoal and fine grain distinguish the housings from the smoother silicone.', '深色玄武岩与跑道的弧线呼应环绕式后挂。炭灰色壳体上的细纹，与表面更光滑的硅胶形成对比。'],
    materials: [['Liquid silicone rubber', '液态硅胶'], ['Textured polycarbonate', '纹理聚碳酸酯'], ['Titanium-alloy band core', '钛合金后挂芯']],
    codes: '426 C · Cool Gray 6 C · 419 C · 425 C',
  },
  sunrise: {
    name: ['Sunrise Orange', '日出橙'],
    colour: ['Sunlit dunes and a running track suggest two sides of orange: warm light and dense pigment. A speckled housing breaks up the solid colour of the band.', '阳光下的沙丘与跑道呈现出橙色的两种质感：柔暖的光色与浓郁的颜料色。壳体的喷点纹理与纯色后挂形成对比。'],
    materials: [['Matte silicone rubber', '哑光硅胶'], ['Speckle-finished polycarbonate', '喷点聚碳酸酯'], ['Textured metal', '纹理金属']],
    codes: '7578 C · 1635 C · 7584 C · 165 C',
  },
};

function MoodBoard({ id, l }) {
  const board = boards[id];
  return <section className="bone-board" aria-label={board.name[l]}>
    <div className="bone-board-copy">
      <h2>{board.name[l]}</h2>
      <div className="bone-board-grid">
        <img src={asset(id + '-swatches')} alt={'Pantone ' + board.codes} loading="lazy"/>
        <div className="bone-board-notes">
          <h3>{['Colour', '色彩'][l]}</h3><p>{board.colour[l]}</p>
          <h3>{['Materials', '材料'][l]}</h3>
          <ol>{board.materials.map(pair => <li key={pair[0]}>{pair[l]}</li>)}</ol>
          <img src={asset(id + '-tones')} alt="" loading="lazy"/>
        </div>
      </div>
    </div>
    <img className="bone-materials" src={asset(id + '-materials')} alt={board.materials.map(pair => pair[l]).join(' · ')} loading="lazy"/>
  </section>;
}

// Markers follow the eight original leaders on the 1920 × 1080 product drawing.
// Coordinates use a 1152 × 648 viewBox so the labels scale with the photograph.
const parts = [
  [245,69,['Earhook','耳挂'],['Liquid silicone rubber','液态硅胶'],['Matte','哑面']],
  [65,196,['Volume buttons','音量按键'],['Solid silicone rubber','固态硅胶'],['Matte','哑面']],
  [64,347,['Charging contact cover','充电触点盖'],['Solid silicone + magnetic metal','固态硅胶、磁吸金属'],['Matte finger recess','扣手位哑面']],
  [64,477,['Rear band','后挂'],['Liquid silicone + memory titanium alloy','液态硅胶、记忆钛合金'],['Matte with UV treatment','哑面，UV 处理']],
  [960,71,['Upper earphone housing','耳机上壳'],['Liquid silicone rubber','液态硅胶'],['Matte with UV treatment','哑面，UV 处理']],
  [961,277,['Lower housing outer layer','耳机下壳外层'],['Metal with VDI-21 texture','VDI-21 纹理金属'],['Matte','哑光']],
  [960,380,['Lower earphone housing','耳机下壳'],['Polycarbonate (PC)','聚碳酸酯（PC）'],['Sprayed speckle finish','喷点处理']],
  [959,493,['Battery housing','电池盒'],['Polycarbonate (PC)','聚碳酸酯（PC）'],['Sprayed speckle finish','喷点处理']],
];
function ComponentDiagram({ media, l }) {
  return <section className="bone-spec">
    <h2>{['LS-BC01 · Sunrise Orange', 'LS-BC01 · 日出橙'][l]}</h2>
    <p>{['Colour matched to the reference sample', '颜色以参考样品为准'][l]}</p>
    <svg viewBox="0 0 1152 648" role="img" aria-label={['Eight component finishes', '八处部件材质与工艺'][l]}>
      <image href={media.src} width="1152" height="648"/>
      {parts.map(([x,y,title,material,finish],i) => <g key={title[0]} transform={`translate(${x} ${y})`}>
        <rect x="-2" y="20" width="191" height="68" fill="white"/>
        <rect x="2" y="2" width="36" height="14" fill="white"/>
        <text x="19" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#527a18">{'P:' + String(i+1).padStart(2,'0')}</text>
        <g className="bone-on-diagram">
          <text y="35" fontSize="12" fontWeight="700">{title[l]}</text>
          <text y="51" fontSize="10.2">{material[l]}</text>
          <text y="65" fontSize="10.2">{finish[l]}</text>
        </g>
      </g>)}
    </svg>
    <dl className="bone-spec-key">{parts.map(([, , title,material,finish],i) =>
      <div key={title[0]}><dt>{String(i+1).padStart(2,'0')} · {title[l]}</dt><dd>{material[l]} · {finish[l]}</dd></div>
    )}</dl>
  </section>;
}

function FitStudy({ l }) {
  return <section className="bone-fit" aria-label={['Fit and acoustic testing','佩戴与声学测试'][l]}>
    <div><h3>{['Fit-comfort record','佩戴舒适度记录'][l]}</h3>
      <a href={asset('fit-1')} target="_blank" rel="noreferrer"><img src={asset('fit-1')} alt={['Original fit survey','佩戴舒适度调查原始记录'][l]} loading="lazy"/></a></div>
    <div><h3>{['Headset acoustic test setup','耳机声学测试佩戴实拍'][l]}</h3>
      <div className="bone-fit-photos">{[2,3,4,5].map((n)=>
        <a key={n} href={asset('fit-'+n)} target="_blank" rel="noreferrer"><img src={asset('fit-'+n)} alt={['Fit test','佩戴测试'][l]+' '+(n-1)} loading="lazy"/></a>)}</div>
    </div>
  </section>;
}

export function BonePanel({ media, lang }) {
  const l = lang === 'zh' ? 1 : 0;
  if (media.bonePanel === 'cover') {
    return <figure className="detail-media-fit-light bone-cover">
      <img src={media.src} alt={l ? '小米骨传导耳机 · 开放律动，畅快运动' : 'Xiaomi Bone Conduction Earphones · Open-ear sound. Freedom to move.'}/>
      {l === 0 && <svg viewBox="0 0 1920 1080" aria-hidden="true">
        <image href="/portfolio/bone-cmf/cover-sky.png?v=2" x="190" y="350" width="840" height="175"/>
        <g fill="white" fontFamily="Arial, sans-serif">
          <text x="202" y="498" fontSize="54" fontWeight="600">Bone Conduction Earphones</text>
          <text x="202" y="550" fontSize="40">Open-ear sound. Freedom to move.</text>
        </g>
      </svg>}
    </figure>;
  }
  if (boards[media.bonePanel]) return <MoodBoard id={media.bonePanel} l={l}/>;
  if (media.bonePanel === 'spec') return <ComponentDiagram media={media} l={l}/>;
  return <FitStudy l={l}/>;
}

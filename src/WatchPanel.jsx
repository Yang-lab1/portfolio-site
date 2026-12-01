import React from 'react';
import './watch-gallery.css';
const url = (name) => '/portfolio/cmf-studies/' + name + '.webp';
const boards = {
  ink: {
    title: ['Ink Blue', '墨蓝'],
    copy: ['Turn the polished bezel and the blue deepens almost to black. The cyan ring on the side button remains visible against the darker surface.', '表圈转向背光处，抛光金属的蓝色接近黑色。侧键上的一圈青色在暗面上依然清楚。'],
    materials: ['PVD-coated metal · Glossy cover glass · Matte silicone', 'PVD 镀层金属 · 亮面盖板玻璃 · 哑光硅胶'],
    colors: [['2965 C','#00263e'],['3125 C','#00aec7'],['Black 6 C','#101820'],['7545 C','#425563']],
  },
};

function Photo({ name, alt = '', ...rest }) {
  return <img src={url(name)} alt={alt} loading="lazy" decoding="async" {...rest} />;
}

function Board({ id, l }) {
  const board = boards[id];
  const tiles = [1,0,2,3,4,-1,-2,-3,5];
  return <div className="cmf-board">
    <div className="cmf-board-copy">{board.title && <><h2>{board.title[l]}</h2><p>{board.copy[l]}</p></>}
      <div className="cmf-tiles">{tiles.map((tile,i) => {
        if (tile > 0) return <Photo key={i} name={id+'-tile-'+tile} />;
        const [code,color] = board.colors[-tile];
        return <div key={i} className="cmf-swatch"><i style={{backgroundColor:color}}/><small>PANTONE {code}</small></div>;
      })}</div>
      <p className="cmf-materials">{board.materials[l]}</p>
    </div><Photo name={id+'-materials'} alt={board.materials[l]} className="cmf-material-photo" />
  </div>;
}

// Label origins are measured on the unlettered 1239 × 570 drawing.
const watchParts = [
  [5.7,31.5,'Touch-panel lens','触控盖板','Clear glass, gloss finish, black printed border.','透明玻璃，亮面，黑色印刷边框。'],
  [5.5,66.4,'Strap','表带','Black silicone with UV treatment. VDI-18 EDM texture.','黑色硅胶，UV 处理，VDI-18 火花纹。'],
  [42.65,17.6,'Side button','侧键','Ink-blue stainless steel, gloss-polished PVD. Pantone 3125 C side infill.','墨蓝色不锈钢，抛光 PVD，侧边填色 Pantone 3125 C。'],
  [42.65,59.2,'Buckle','表扣','Ink-blue stainless steel, gloss-polished PVD.','墨蓝色不锈钢，抛光 PVD。'],
  [42.65,75.6,'Bezel','表圈','Ink-blue zinc alloy, gloss-polished PVD.','墨蓝色锌合金，抛光 PVD。'],
  [79.55,9.5,'Strap keeper','表带固定环','Black silicone with UV treatment. VDI-18 texture, gloss logo.','黑色硅胶，UV 处理，VDI-18 纹理，亮面标志。'],
  [79.45,26.2,'Charging pins','充电触点','Silver-coloured metal. Gloss level 7/10.','银色金属，光泽度 7/10。'],
  [79.35,42.0,'Heart-rate sensor lens','心率传感器镜片','Clear polycarbonate, gloss finish. Reverse screen print (LS11).','透明 PC，亮面，背面丝印（LS11）。'],
  [79.35,58.3,'Rear housing','后壳','Black glass-filled PC. VDI-27 texture, laser marking.','黑色玻纤增强 PC，VDI-27 纹理，镭雕标记。'],
];

function WatchSpec({ l }) {
  const number = i => String(i + 1).padStart(2, '0');
  return <div className="cmf-watch-spec">
    <div className="cmf-watch-diagram">
      <img src="/portfolio/cmf-electronics-source-cover.jpg" width="1239" height="570" alt={['Front and rear views of the LS11-P watch','LS11-P 手表正面与背面'][l]} loading="lazy" />
      {watchParts.map(([x,y],i)=><span key={i} className="cmf-watch-pin" style={{left:x+'%',top:y+'%'}} aria-hidden="true">{number(i)}</span>)}
    </div>
    <dl className="cmf-watch-key">{watchParts.map(([x,y,en,zh,finishEn,finishZh],i)=>
      <div key={en} style={{'--label-x':x+'%','--label-y':y+'%'}}>
        <dt><span>{number(i)} </span>{[en,zh][l]}</dt><dd>{[finishEn,finishZh][l]}</dd>
      </div>)}</dl>
  </div>;
}

export function WatchPanel({ panel, lang }) {
  const l = lang === 'zh' ? 1 : 0;
  let body;
  if (panel === 'ink') body = <Board id="ink" l={l}/>;
  if (panel === 'spec') body = <><WatchSpec l={l}/><a className="watch-original" href="/portfolio/heart-bracelet-detail-02.png" target="_blank" rel="noreferrer">{['Original CMF drawing','查看原始 CMF 图'][l]}</a></>;
  if (panel === 'samples') body = <div className="cmf-photo-block"><header><h2>{['Signed Limit Samples','限度样签样'][l]}</h2></header><div className="cmf-samples cmf-photo-row">{[1,2,3].map(i=><Photo key={i} name={'sample-'+i} alt={['Watch case sample','表壳签样'][l]+' '+i}/>)}</div></div>;
  return <section className="cmf-study" data-watch-panel={panel}>{body}</section>;
}

import React, {useState, useRef, useEffect} from 'react';
import './airdots.css';
const url = (name) => '/portfolio/cmf-studies/' + name + '.webp';
export const study = (id, image) => ({ study: id, src: url(image) });
export const airDotsCover = url('airdots-cover');
function Photo({ name, alt = '', ...rest }) {
  return <img src={url(name)} alt={alt} loading="lazy" decoding="async" {...rest} />;
}

const drawingViews = [
  ['perspective','Perspective','装配透视'],['top','Top','俯视'],['front','Front','正面'],['right','Right','右视'],
  ['rear','Rear','背面'],['left','Left','左视'],['bottom','Bottom','底面'],
];
function DrawingViews({ l }) {
  const [current,setCurrent] = useState(0);
  const [asset,en,zh] = drawingViews[current];
  return <div className="cmf-drawings">
    <div className="cmf-drawing-stage"><Photo key={asset} name={'drawing-'+asset} alt={[en,zh][l]} /></div>
    <div className="cmf-drawing-controls"><small>{['T12 · Standard Edition','T12 · 普及版'][l]}</small>
      <div className="cmf-view-options">{drawingViews.map(([key,e,z],i)=><button type="button" key={key} aria-pressed={current===i} onClick={()=>setCurrent(i)}><Photo name={'drawing-'+key} /><span>{[e,z][l]}</span></button>)}</div>
    </div>
  </div>;
}
const airDotsSheets = {
  'airdots-board': ['11', 'Basic 2 · Colour and materials', 'Basic 2 · 色彩与材料'],
  'airdots-black': ['12', 'Basic 2 · Black · 15 component finishes', 'Basic 2 · 黑色款 · 15 处部件工艺'],
  'airdots-white': ['white', '033-T09 · White · 10 component finishes', '033-T09 · 白色款 · 10 处部件工艺'],
  'airdots-marking': ['14', 'AirDots Youth Edition · Case-bottom engraving', 'AirDots 青春版 · 底壳镭雕'],
};
function AirDotsSheet({ sheet, l }) {
  const [file, en, zh] = sheet;
  const src = '/portfolio/airdots/' + file + (l ? '-zh.webp' : '-en.webp');
  return <a className="cmf-diagram-link" href={src} target="_blank" rel="noreferrer">
    <img src={src} width="2880" height="1620" loading="lazy" alt={l ? zh : en}/>
  </a>;
}
function StudyContent({id,l}) {
  return id === 'drawing' ? <DrawingViews l={l}/> : <AirDotsSheet sheet={airDotsSheets[id]} l={l}/>;
}
export function CmfStudy({ id, lang, motionEnabled }) {
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current;
    if (!motionEnabled || !el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let animation;
    const observer=new IntersectionObserver(entries=>{
      if (!entries.some(entry=>entry.isIntersecting)) return;
      animation=el.firstElementChild.animate([{opacity:0.25,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:580,easing:'cubic-bezier(.2,.7,.2,1)'});
      observer.disconnect();
    });
    observer.observe(el);
    return ()=>{observer.disconnect();animation?.cancel();};
  },[id,motionEnabled]);
  return <section ref={ref} className="cmf-study" data-study={id}><StudyContent id={id} l={lang==='zh'?1:0}/></section>;
}

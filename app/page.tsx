'use client';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import s from './page.module.css';
const ids = Array.from({length:8},(_,i)=>i+1);
const abilities = [
 {title:'文化资源研判', description:'在地民俗调研与文化价值识别，擅长从现场挖掘可 IP 化的内容资产。'},
 {title:'市场与客群洞察', description:'受众画像、市场定位与传播路径规划。'},
 {title:'内容策划与方案呈现', description:'品牌故事构建、创意构思及汇报方案撰写。'},
];
const number = (n:number)=>String(n).padStart(2,'0');
function Art({n,className=''}:{n:number;className?:string}) { return <Image className={className} src={`/doodles/project-${number(n)}.svg`} alt={`三色手绘占位插画 ${number(n)}`} width={400} height={360} sizes="(max-width: 700px) 90vw, 25vw"/>; }
export default function Home(){
 // 画廊外层提供滚动距离；内层 sticky。只有进度写入 CSS，不在滚动时触发 React 渲染。
 const gallery = useRef<HTMLElement>(null);
 const [paused,setPaused]=useState(false);
 useEffect(()=>{
  const el=gallery.current;if(!el)return;
  const query=window.matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
  const update=()=>{frame=0;const r=el.getBoundingClientRect();const range=el.offsetHeight-window.innerHeight;const progress=query.matches||window.innerWidth<=700?1:Math.max(0,Math.min(1,-r.top/Math.max(1,range)));el.style.setProperty('--progress',String(progress));};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);query.addEventListener('change',schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);query.removeEventListener('change',schedule);};
 },[]);
 return <main id="top">
  {/* 纯 CSS 开场：独立于 hydration 自动退场，不阻塞网页交互。 */}
  <div className={s.intro} aria-hidden="true">
   <div className={s.introCollage}>
    <span className={s.introStar}>✳</span>
    <div className={s.introLetters}>{['L','I','N'].map((letter,i)=><span className={s.introLetter} style={{'--i':i} as CSSProperties} key={letter}>{letter}</span>)}</div>
    <span className={s.introDoodle}>✧</span>
   </div>
  </div>
  <a className={s.skip} href="#about">跳转到正文</a>
  <header className={`${s.header} flex items-center justify-between gap-6`}>
   <a className={s.logo} href="#top" aria-label="LIN 首页"><span className={s.logoFlower}>✳</span> LIN<span className={s.logoNote}>culture & stories</span></a>
   <nav className="flex flex-wrap items-center gap-x-7 gap-y-2" aria-label="主导航">{['关于我','理念','作品','兴趣'].map((v,i)=><a key={v} href={`#${['about','statement','projects','interests'][i]}`}>{v}</a>)}</nav>
   <a className={s.button} href="#contact">联系我</a>
  </header>
  <section className={s.hero} aria-labelledby="hero-title">
   <div className={s.eyebrow}><span>LIN / 文旅投资运营</span><span>2026</span></div>
   <div className={s.heroTitle}><h1 id="hero-title">把在地文化，<br/><span>讲成能走远的故事。</span></h1><div className={s.heroSticker}><Art n={1}/><span>culture & stories</span></div><span className={s.scribble} aria-hidden="true">✳</span></div>
   <div className={s.heroBottom}><p>文旅投资运营<br/>文化资源 · 市场洞察 · 内容策划</p><span className={s.hand}>culture, with care.</span><span className={s.scrollNote}>向下探索</span></div>
   <div className={s.services}>{abilities.map((ability,i)=>{const n=i+1;return <a href="#about" key={ability.title} className={s.service}><span className={s.serviceNumber}>({number(n)})</span><span className={s.serviceContent}><span>{ability.title}</span><span className={s.serviceDescription}>{ability.description}</span></span><span className={s.serviceMark} aria-hidden="true">✳</span><div className={s.servicePreview}><Art n={n}/></div></a>;})}</div>
  </section>
  <section className={s.about} id="about"><div className={s.sectionLabel}>01 / 关于我 <span>✳</span></div><div><h2>以文化为起点，<br/>探索在地价值。</h2><div className={s.copyColumns}><p>个人经历待补充。</p><p>我关注文化资源研判、市场与客群洞察，以及内容策划与方案呈现。</p></div><a className={s.button} href="#contact">联系我</a></div></section>
  <section id="statement" className={s.statement}><span className={s.hand}>culture, with care.</span><h2>价值探索<br/><span>开发保护</span><br/>可持续传播</h2><div className={s.statementArt}><Art n={3}/></div><span className={s.statementNote}>可持续文化传播</span></section>
  <section ref={gallery} id="projects" className={s.gallery} aria-labelledby="projects-title"><div className={s.gallerySticky}><div className={s.galleryHeading}><h2 id="projects-title">作品 <sup>待补充</sup></h2><span className={s.hand}>work in progress ✳</span></div><div className={s.projectGrid}>{[0,1,2,3].map(col=><div className={s.projectColumn} key={col} style={{'--col':col} as CSSProperties}>{[col+1,col+5].map(n=><figure key={n} className={s.project} style={{order:n}}><Art n={n}/><figcaption><span>作品 {number(n)}</span><span>待补充 · 占位插画</span></figcaption></figure>)}</div>)}</div></div></section>
  <section className={s.clients} id="interests"><div className={s.clientsLabel}><span>02 / 兴趣</span><button type="button" className={s.textButton} onClick={()=>setPaused(!paused)} aria-pressed={paused}>{paused?'播放':'暂停'}</button></div><div className={s.marquee} style={{animationPlayState:paused?'paused':'running'}}>{[0,1].map(copy=><div className={s.marqueeGroup} key={copy} aria-hidden={copy===1}>{Array.from({length:8},(_,i)=><span key={i} className={s.client}><b aria-hidden="true">{['✳','○','✿','◇'][i%4]}</b>{i%2===0?'手工制作':'HANDMADE'}</span>)}</div>)}</div></section>
  <section id="contact" className={s.cta}><div className={s.sectionLabel}>03 / 联系我 <span>2026</span></div><h2>从在地出发，<br/><span>让故事走远。</span></h2><span className={s.ctaFlower} aria-hidden="true">✳</span><div className={s.subscribe}><p>文化资源 · 市场洞察 · 内容策划</p><div className={s.contactEmail}><span>欢迎来信</span><a href="mailto:linyang3639@163.com">linyang3639@163.com</a><a className={s.button} href="mailto:linyang3639@163.com">写封邮件</a></div></div></section>
  <footer className={s.footer}><a className={s.footerLogo} href="#top">LIN<span>✳</span></a><div className={s.footerDetails}><a href="mailto:linyang3639@163.com">linyang3639@163.com</a><span>文旅投资运营</span><a href="#about">关于我</a><a href="#projects">作品</a><a href="#contact">联系我</a><span>© 2026 / LIN</span></div></footer>
 </main>;
}

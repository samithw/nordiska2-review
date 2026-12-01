import { lengthAtY } from './journey-motion';
const route=document.querySelector('.journey-route');
const svg=route.querySelector('.journey-path');
const paths=[...svg.querySelectorAll('path')];
const progress=svg.querySelector('.journey-path-progress');
const stages=[...route.querySelectorAll('.journey-stage')];
const links=[...document.querySelectorAll('[data-stage-link]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0,length=0,points=[];
function draw(){
 const bounds=route.getBoundingClientRect();
 svg.setAttribute('viewBox',`0 0 ${bounds.width} ${bounds.height}`);
 stages.forEach(stage=>{
  const heading=stage.querySelector('h2');
  const stop=stage.querySelector('.journey-stop');
  const firstLineCentre=heading.getBoundingClientRect().top-stage.getBoundingClientRect().top+parseFloat(getComputedStyle(heading).lineHeight)/2;
  stop.style.top=`${firstLineCentre-stop.offsetHeight/2}px`;
 });
 points=stages.map(stage=>{const r=stage.querySelector('.journey-stop').getBoundingClientRect();return{x:r.left+r.width/2-bounds.left,y:r.top+r.height/2-bounds.top}});
 const mobile=innerWidth<=1200;
 const endElement=route.querySelector('.journey-end');
 const finalX=points[points.length-1].x;
 endElement.style.setProperty('--journey-end-offset',`${mobile?0:finalX-bounds.width/2}px`);
 const marker=endElement.querySelector('.journey-scroll-marker').getBoundingClientRect();
 const last={x:finalX,y:marker.top+marker.height/2-bounds.top};
 let d=`M ${points[0].x} 0 L ${points[0].x} ${points[0].y}`;
 points.slice(1).forEach((point,i)=>{
  const previous=points[i];
  if(mobile){d+=` L ${point.x} ${point.y}`;return;}
  // Turn in the space between stages, keeping the path out of text and cards.
  const turnY=stages[i+1].getBoundingClientRect().top-bounds.top;
  const direction=Math.sign(point.x-previous.x);
  const radius=Math.min(56,Math.abs(point.x-previous.x)/2);
  const firstSweep=direction>0?0:1;
  d+=` L ${previous.x} ${turnY-radius} A ${radius} ${radius} 0 0 ${firstSweep} ${previous.x+direction*radius} ${turnY} H ${point.x-direction*radius} A ${radius} ${radius} 0 0 ${1-firstSweep} ${point.x} ${turnY+radius} L ${point.x} ${point.y}`;
 });
 d+=` L ${last.x} ${last.y}`;
 paths.forEach(path=>path.setAttribute('d',d));
 length=progress.getTotalLength();progress.style.strokeDasharray=String(length);
 update();
 dispatchEvent(new Event('journey-layout'));
}
function update(){
 frame=0;const bounds=route.getBoundingClientRect();
 const cursor=innerHeight*.48-bounds.top;
 progress.style.strokeDashoffset=String(reduce.matches?0:length-lengthAtY(progress,cursor));
 let current=-1;
 stages.forEach((stage,i)=>{const reached=cursor>=points[i].y;stage.toggleAttribute('data-reached',reached||reduce.matches);if(reached)current=i});
 links.forEach((link,i)=>{if(i===current)link.setAttribute('aria-current','step');else link.removeAttribute('aria-current')});
}
function request(){if(!frame)frame=requestAnimationFrame(update)}
new ResizeObserver(draw).observe(route);
addEventListener('scroll',request,{passive:true});
reduce.addEventListener('change',request);
document.fonts.ready.then(draw);
draw();

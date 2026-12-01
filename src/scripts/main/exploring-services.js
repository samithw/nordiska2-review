import { lengthAtY } from './journey-motion';
const section=document.querySelector('.exploring-services');
const svg=section.querySelector('.exploring-path');
const base=svg.querySelector('.exploring-path-base');
const group=svg.querySelector('.exploring-path-progress');
const progress=document.createElementNS('http://www.w3.org/2000/svg','path');
group.replaceChildren(progress);
const nodes=[...section.querySelectorAll('.exploring-junction')];
const route=document.querySelector('.journey-route');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let points=[],length=0,frame=0;
function drawBranches(){
 const bounds=section.getBoundingClientRect(),routeBounds=route.getBoundingClientRect();
 const previous=route.querySelector('.journey-stage:last-of-type .journey-stop').getBoundingClientRect();
 const rootX=previous.left+previous.width/2-bounds.left;
 const startY=routeBounds.bottom-120,height=bounds.bottom-startY;
 svg.style.top=`${startY-bounds.top}px`;svg.style.height=`${height}px`;
 svg.setAttribute('viewBox',`0 0 ${bounds.width} ${height}`);
 points=nodes.map(node=>{const r=node.getBoundingClientRect();return{x:r.left+r.width/2-bounds.left,y:r.top+r.height/2-startY}});
 const trunkX=points[0].x;
 const direction=Math.sign(trunkX-rootX),radius=Math.min(40,Math.abs(trunkX-rootX)/2);
 const marker=route.querySelector('.journey-scroll-marker').getBoundingClientRect();
 const markerGap=parseFloat(getComputedStyle(route).getPropertyValue('--journey-marker-gap'));
 const rootY=Math.max(0,marker.bottom-startY+markerGap);
 const turnY=Math.max(bounds.top-startY-48,rootY+radius+12);
 let d=`M ${rootX} ${rootY}`;
 if(radius>0){const sweep=direction>0?0:1;d+=` V ${turnY-radius} A ${radius} ${radius} 0 0 ${sweep} ${rootX+direction*radius} ${turnY} H ${trunkX-direction*radius} A ${radius} ${radius} 0 0 ${1-sweep} ${trunkX} ${turnY+radius}`;}
 d+=` V ${points[points.length-1].y}`;
 base.setAttribute('d',d);progress.setAttribute('d',d);
 length=progress.getTotalLength();progress.style.strokeDasharray=String(length);
 updateBranches();
}
function updateBranches(){
 frame=0;if(!points.length)return;
 const cursor=innerHeight*.48-svg.getBoundingClientRect().top;
 progress.style.strokeDashoffset=String(reduce.matches?0:length-lengthAtY(progress,cursor));
 nodes.forEach((node,i)=>node.closest('.exploring-branch').toggleAttribute('data-reached',reduce.matches||cursor>=points[i].y));
 const marker=route.querySelector('.journey-scroll-marker').getBoundingClientRect();
 route.querySelector('.journey-end').toggleAttribute('data-reached',reduce.matches||innerHeight*.48>=marker.top+marker.height/2);
}
function request(){if(!frame)frame=requestAnimationFrame(updateBranches);}
const resize=new ResizeObserver(drawBranches);resize.observe(section);resize.observe(route);
document.fonts.ready.then(drawBranches);
addEventListener('journey-layout',drawBranches);addEventListener('resize',drawBranches,{passive:true});addEventListener('scroll',request,{passive:true});reduce.addEventListener('change',request);
drawBranches();

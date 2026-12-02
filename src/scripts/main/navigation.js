import { currentNavItem, withBase } from '../../utils/paths';
import services from '../../data/services.json';
import industries from '../../data/industries.json';
import { locations } from '../../data/locations';
const $ = s => document.querySelector(s);
const buttons = [];
const menus = {
  about: {title:'Who we are',copy:'We take Nordic cleantech global. Nordiska Solutions turns regional innovation into international commercial impact.',links:[['About Nordiska','/about/'],['Our story','/about/#our-story'],['How we work','/about/#approach'],['Our values','/about/#values']],feature:['Explore our expertise →','/services/']},
  services: {title:'What we do',copy:'From research-driven market entry strategies to hands-on execution, we turn global ambitions into actionable growth plans.',links:[['All services','/services/'],...services.map(s=>[s.name,s.interactive ? `/contact/?service=${s.slug}` : `/services/${s.slug}/`])],feature:['Explore market entry →','/services/market-entry-strategy/']},
  industries: {title:'Industries we serve',copy:'Specialized expertise for a sustainable future. We connect cleantech innovators with the markets, partners and projects that need them.',links:[['All industries','/industries/'],...industries.map(s=>[s.name,`/industries/${s.slug}/`])],feature:['Explore water & wastewater →','/industries/water-wastewater/']},
  locations: {title:'Our locations',copy:'International perspective, connected to local market knowledge. Explore our network across Europe, Asia and the Middle East.',links:[['Our global presence','/locations/'],...locations.map(country=>[country.name,`/locations/#${country.slug}`])],feature:['Discuss your target market →','/contact/']},
  mobile: {title:'Explore Nordiska',copy:'Connecting technology with global opportunity.',links:[['Home','/'],['Who we are','/about/'],['What we do','/services/'],['Industries we serve','/industries/'],['Our locations','/locations/'],['Contact us','/contact/']],feature:['Explore our presence →','/locations/']}
};
let opener = null, key = null;
const menu = $('#mega');
const navigationStatus = $('#menu-navigation-status');
let pendingLink = null;
let navigationTimer;

function clearPendingNavigation(){
  clearTimeout(navigationTimer);
  pendingLink?.removeAttribute('data-menu-pending');
  pendingLink = null;
  navigationStatus.textContent = '';
}

function closeMenu(){
  clearPendingNavigation();
  if($('#mega').hidden)return;
  $('#mega').hidden=true; document.body.classList.remove('menu-open');document.body.style.overflow='';
  $('main').inert=false;$('footer').inert=false;
  buttons.forEach(b=>b.setAttribute('aria-expanded','false'));key=null;opener?.focus();
  document.dispatchEvent(new CustomEvent('nordiska:menu-change',{detail:{open:false}}));
}
function openMenu(next,button){
  if(key===next){closeMenu();return;}
  clearPendingNavigation();
  key=next;opener=button;const m=menus[next];
  $('#menu-title').textContent=m.title;$('#menu-copy').textContent=m.copy;
  $('#menu-links').replaceChildren(...m.links.map(([label,href])=>{
    const link=document.createElement('a');
    link.href=withBase(href);
    const current=currentNavItem(location.pathname,href,next==='mobile');
    if(current) link.setAttribute('aria-current',current);
    const text=document.createElement('span');
    text.className='action-link-label';
    text.textContent=label;
    if(current) {
      const strokes=document.createElement('span');
      strokes.className='nav-current-strokes';
      strokes.setAttribute('aria-hidden','true');
      text.append(strokes);
    }
    const arrow=document.createElement('span');
    arrow.textContent='→';
    link.append(text,arrow);
    return link;
  }));
  $('#menu-feature-link').toggleAttribute('data-enquiry',m.feature[1].startsWith('/contact/'));$('#menu-feature-link').href=withBase(m.feature[1]);$('#menu-feature-link').textContent=m.feature[0];
  $('#mega').hidden=false;document.body.classList.add('menu-open');document.body.style.overflow='hidden';
  $('main').inert=true;$('footer').inert=true;
  buttons.forEach(b=>b.setAttribute('aria-expanded',String(b===button)));$('.mega-close').focus();
  document.dispatchEvent(new CustomEvent('nordiska:menu-change',{detail:{open:true}}));
}
export function bindMenuButtons(root=document){
  root.querySelectorAll('[data-menu]').forEach(button=>{
    if(buttons.includes(button))return;
    buttons.push(button);
    button.addEventListener('click',()=>openMenu(button.dataset.menu,button));
  });
}
bindMenuButtons();
$('.mega-close').addEventListener('click',closeMenu);
menu.addEventListener('click',event=>{
  const link = event.target.closest('a[href]');
  if(!link || event.defaultPrevented || event.button!==0 ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
    link.hasAttribute('download') || (link.target && link.target!=='_self')) return;

  const destination = new URL(link.href);
  const current = new URL(location.href);
  if(destination.origin===current.origin && destination.pathname===current.pathname &&
    destination.search===current.search && destination.href.includes('#')){
    closeMenu();
    return;
  }

  clearPendingNavigation();
  pendingLink = link;
  link.setAttribute('data-menu-pending','');
  link.after(navigationStatus);
  navigationTimer = setTimeout(()=>{navigationStatus.textContent = 'Opening page…';},400);
});
menu.addEventListener('nordiska:enquiry-open',closeMenu);
window.addEventListener('pageshow',event=>{
  if(event.persisted && pendingLink) closeMenu();
});
document.addEventListener('keydown',e=>{
  if($('#mega').hidden)return;
  if(e.key==='Escape')closeMenu();
  if(e.key==='Tab'){
    const items=[...document.querySelectorAll('#mega a,#mega button')].filter(el=>el.getClientRects().length);
    const first=items[0],last=items.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});

import { withBase } from '../../utils/paths';
import { serviceAliases, industryAliases } from '../../data/enquiryOptions';

const form = document.querySelector('[data-enquiry-form]');
const dialog = document.querySelector('#enquiry-dialog');
const slot = dialog?.querySelector('[data-enquiry-slot]');
const home = form?.parentNode;
const nextSibling = form?.nextSibling;
const context = dialog?.querySelector('[data-enquiry-context]');
let opener = null;
let previousOverflow = '';
const field = name => form?.elements.namedItem(name);

function updateExploring() {
 const exploring = field('service').value === 'exploring-other-services';
 form.classList.toggle('is-exploring',exploring);
 const group = form.querySelector('[data-exploring-fields]');
 group.hidden = !exploring;
 group.disabled = !exploring;
 const other = exploring && field('requirement').value === 'other';
 form.querySelector('[data-other-field]').hidden = !other;
 field('other').disabled = !other;
 field('other').required = other;
 // The short service requirement and broader enquiry are independent fields.
 form.querySelector('[data-message-field]').hidden = false;
 field('message').disabled = false;
 field('message').required = true;
}
function refreshContext() {
 if (!context) return;
 const titles={service:'Service',industry:'Industry',location:'Location'};
 const selections=['service','industry','location'].flatMap(name=>{
  const select=field(name);
  return select.value ? [{title:titles[name],value:select.selectedOptions[0].textContent}] : [];
 });
 const signature=JSON.stringify(selections);
 if(context.dataset.signature===signature) return;
 context.dataset.signature=signature;
 const caption=document.createElement('span');
 caption.className='enquiry-context-caption';caption.textContent='Your selections:';
 const tags=selections.map(selection=>{
  const tag=document.createElement('span');tag.className='enquiry-selection-tag';
  const label=document.createElement('strong');label.textContent=selection.title+': ';
  tag.append(label,document.createTextNode(selection.value));
  return tag;
 });
 context.replaceChildren(caption,...tags);
 context.hidden=!selections.length;
}
// Native selects stay accessible; clipped selections gain a wrapping visual copy.
const selectSummaries = form ? [...form.querySelectorAll('select')].map(select=>{
 const summary=document.createElement('span');
 summary.className='enquiry-selected-value';summary.hidden=true;
 summary.setAttribute('aria-hidden','true');
 select.after(summary);
 return {select,summary};
}) : [];
const measureContext=document.createElement('canvas').getContext('2d');
let summaryFrame=0;
function refreshSelectedLabels() {
 summaryFrame=0;
 for (const {select,summary} of selectSummaries) {
  const text=select.value ? select.selectedOptions[0]?.textContent.trim() || '' : '';
  const style=getComputedStyle(select);
  measureContext.font=`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const spacing=parseFloat(style.letterSpacing)||0;
  const textWidth=measureContext.measureText(text).width+spacing*Math.max(0,text.length-1);
  const available=select.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-28;
  summary.textContent=text ? `Selected: ${text}` : '';
  summary.hidden=!text || select.clientWidth===0 || textWidth<=available;
  if(text) select.title=text;
  else select.removeAttribute('title');
 }
}
function scheduleSelectedLabels() {
 if(!summaryFrame) summaryFrame=requestAnimationFrame(refreshSelectedLabels);
}

function applyContext(url) {
 for (const name of ['service','industry','location','requirement']) {
  let value=url.searchParams.get(name);
  if (name==='service') value=serviceAliases[value] || value;
  if (name==='industry') value=industryAliases[value] || value;
  const select=field(name);
  // Context replaces only explicitly supplied fields, preserving the visitor's draft.
  if(value && [...select.options].some(option=>option.value===value)) select.value=value;
 }
 const goal=url.searchParams.get('goal');
 if (!field('message').value && goal) field('message').value=goal==='project'?'I would like to discuss a project requirement.':goal==='technology'?'I would like to explore international growth for our technology.':'';
 updateExploring();
 refreshContext();
 scheduleSelectedLabels();
}

export function openEnquiry(href, trigger = null) {
 if (!form || !dialog || typeof dialog.showModal !== 'function') {
  window.location.assign(href);
  return;
 }
 const url=new URL(href,location.href);
 applyContext(url);
 if (dialog.open) return;
 trigger?.dispatchEvent(new CustomEvent('nordiska:enquiry-open',{bubbles:true}));
 opener=trigger?.getClientRects().length ? trigger : document.activeElement;
 previousOverflow=document.body.style.overflow;
 slot.append(form);
 dialog.showModal();
 scheduleSelectedLabels();
 document.body.style.overflow='hidden';
 dialog.scrollTop=0;
 dialog.querySelector('[data-enquiry-close]').focus({preventScroll:true});
}

if (form && dialog) {
 applyContext(new URL(location.href));
 form.querySelector('[data-enquiry-submit]').disabled=false;
 form.addEventListener('change',()=>{updateExploring();refreshContext();scheduleSelectedLabels()});
 const selectObserver=new ResizeObserver(scheduleSelectedLabels);
 selectSummaries.forEach(({select})=>selectObserver.observe(select));
 document.fonts.ready.then(scheduleSelectedLabels);
 form.addEventListener('input',()=>{
  const status=form.querySelector('[data-enquiry-status]');
  status.hidden=true;
 });
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data=new FormData(form);
  const label=name=>{
   const element=field(name);
   if (element.disabled || !data.get(name)) return 'Not specified';
   return element.tagName==='SELECT'?element.selectedOptions[0].textContent:String(data.get(name));
  };
  const entries=[['name','Name'],['company','Company'],['email','Email'],['service','Service'],['industry','Industry'],['location','Location']];
  if(field('service').value==='exploring-other-services') {
   entries.push(['requirement','Service requirement']);
   if(field('requirement').value==='other') entries.push(['other','Requested support']);
  }
  if (!field('message').disabled) entries.push(['message','How can we help?']);
  const text='NORDISKA SOLUTIONS — ENQUIRY\n\n'+entries.map(([key,title])=>`${title}: ${label(key)}`).join('\n\n');
  const downloadUrl=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.href=downloadUrl;link.download='nordiska-enquiry.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(downloadUrl),1000);
  const status=form.querySelector('[data-enquiry-status]');status.hidden=false;
  status.textContent='Your enquiry has been prepared for download. It has not been sent to Nordiska.';
 });
 dialog.querySelector('[data-enquiry-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog) return;
  const bounds=dialog.getBoundingClientRect();
  if(event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom) dialog.close();
 });
 dialog.addEventListener('close',()=>{
  document.body.style.overflow=previousOverflow;
  if(home!==slot) home.insertBefore(form,nextSibling?.parentNode===home?nextSibling:null);
  if(opener?.isConnected) opener.focus({preventScroll:true});
 });
 document.addEventListener('click',event=>{
  if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  // composedPath also finds enquiry links inside the homepage orbit's shadow DOM.
  const link=event.composedPath().find(node=>node instanceof Element && node.matches('a[href]'));
  if(!link || link.hasAttribute('download') || (link.getAttribute('target') && link.getAttribute('target')!=='_self')) return;
  const url=new URL(link.getAttribute('href'),location.href);
  if(url.origin!==location.origin || url.pathname.replace(/\/$/,'')!==withBase('/contact/').replace(/\/$/,'')) return;
  const hasEnquiryContext=['service','industry','location','requirement','goal'].some(name=>url.searchParams.has(name));
  // Contact navigation opens the full page; contextual and explicit CTAs open the dialog.
  if (!link.hasAttribute('data-enquiry') && !hasEnquiryContext) return;
  event.preventDefault();
  openEnquiry(url.href,link);
 });
}

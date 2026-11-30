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
 const group = form.querySelector('[data-exploring-fields]');
 group.hidden = !exploring;
 group.disabled = !exploring;
 const other = exploring && field('requirement').value === 'other';
 form.querySelector('[data-other-field]').hidden = !other;
 field('other').disabled = !other;
 field('other').required = other;
 // Avoid asking for the same free text twice when the visitor chooses Other.
 field('message').required = !other;
}
function refreshContext() {
 if (!context) return;
 const labels = ['service','industry','location'].map(name=>{
  const select=field(name);
  return select.value ? select.selectedOptions[0].textContent : '';
 }).filter(Boolean);
 context.textContent=labels.join(' · ');
 context.hidden=!labels.length;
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
}

export function openEnquiry(href, trigger = null) {
 if (!form || !dialog || typeof dialog.showModal !== 'function') {
  window.location.assign(href);
  return;
 }
 const url=new URL(href,location.href);
 applyContext(url);
 if (dialog.open) return;
 opener=trigger?.getClientRects().length ? trigger : document.activeElement;
 previousOverflow=document.body.style.overflow;
 slot.append(form);
 dialog.showModal();
 document.body.style.overflow='hidden';
 dialog.scrollTop=0;
 dialog.querySelector('[data-enquiry-close]').focus({preventScroll:true});
}

if (form && dialog) {
 applyContext(new URL(location.href));
 form.querySelector('[data-enquiry-submit]').disabled=false;
 form.addEventListener('change',()=>{updateExploring();refreshContext()});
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
  const entries=[['name','Name'],['company','Company'],['email','Work email'],['service','Service'],['industry','Industry'],['location','Location'],['market','Target market'],['technology','Technology / project']];
  if(field('service').value==='exploring-other-services') {
   entries.push(['requirement','Service requirement']);
   if(field('requirement').value==='other') entries.push(['other','Requested support']);
  }
  entries.push(['message','Opportunity']);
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
  event.preventDefault();
  openEnquiry(url.href,link);
 });
}

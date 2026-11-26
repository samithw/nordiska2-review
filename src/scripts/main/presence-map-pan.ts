/** Mouse and pen panning; touch retains native scrolling, inertia and pinch zoom. */
document.querySelectorAll<HTMLElement>('.presence-map-frame').forEach(frame => {
 let gesture: {pointerId:number; x:number; scrollLeft:number; moved:boolean} | null = null;
 let suppressClick = false;
 const update = () => frame.classList.toggle('is-pannable', frame.scrollWidth > frame.clientWidth + 1);
 new ResizeObserver(update).observe(frame);
 update();

 frame.addEventListener('pointerdown', event => {
  suppressClick = false;
  if (event.pointerType === 'touch' || !event.isPrimary || event.button !== 0 || !frame.classList.contains('is-pannable')) return;
  gesture = {pointerId:event.pointerId, x:event.clientX, scrollLeft:frame.scrollLeft, moved:false};
 });
 frame.addEventListener('pointermove', event => {
  if (!gesture || gesture.pointerId !== event.pointerId) return;
  const distance = event.clientX - gesture.x;
  if (!gesture.moved && Math.abs(distance) < 6) return;
  if (!gesture.moved) {
   gesture.moved = true;
   frame.setPointerCapture(event.pointerId);
   frame.classList.add('is-dragging');
  }
  event.preventDefault();
  frame.scrollLeft = gesture.scrollLeft - distance;
 });
 const finish = (event: PointerEvent) => {
  if (!gesture || gesture.pointerId !== event.pointerId) return;
  suppressClick = gesture.moved;
  gesture = null;
  frame.classList.remove('is-dragging');
  if (frame.hasPointerCapture(event.pointerId)) frame.releasePointerCapture(event.pointerId);
 };
 window.addEventListener('pointerup', finish);
 window.addEventListener('pointercancel', finish);
 frame.addEventListener('lostpointercapture', finish);
 frame.addEventListener('dragstart', event => {
  if (frame.classList.contains('is-pannable')) event.preventDefault();
 });
 frame.addEventListener('click', event => {
  // Keyboard activation remains available; a fresh pointerdown resets this flag.
  if (!suppressClick || event.detail === 0) return;
  event.preventDefault();
  event.stopPropagation();
  suppressClick = false;
 }, true);
});

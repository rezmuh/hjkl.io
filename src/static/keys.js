// h back, j down, k up, l open. On the home page j and k move between apps and posts; in a post they scroll.
{
const rows = [...document.querySelectorAll('.pick')], back = document.querySelector('[data-back]');
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const move = d => {
  if (!rows.length) return scrollBy({ top:d*120, behavior:calm.matches ? 'auto' : 'smooth' });
  const at = rows.indexOf(document.activeElement);
  const next = rows[at < 0 ? (d > 0 ? 0 : rows.length-1) : Math.max(0,Math.min(rows.length-1,at+d))];
  next.focus({ preventScroll:true });
  next.closest('li').scrollIntoView({ block:'nearest', behavior:calm.matches ? 'auto' : 'smooth' });
};
const keys = {
  j:() => move(1), k:() => move(-1),
  l:() => rows.includes(document.activeElement) && document.activeElement.click(),
  h:() => back ? back.click() : document.activeElement.blur(),
};
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select')) return;
  if (Object.hasOwn(keys,e.key)) { e.preventDefault(); keys[e.key](); }
});
// Coming back from an app or a post selects it again.
const from = location.hash && document.getElementById(location.hash.slice(1));
const row = from && rows.find(r => r === from || from.contains(r) && from.matches('li'));
// The browser clears focus when it jumps to the address's #part, so wait for that.
if (row) addEventListener('load', () => requestAnimationFrame(() => row.focus({ preventScroll:true })));
}

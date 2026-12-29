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
// An address such as #inkeri selects that app: from the menu, or when coming back from its page or a post.
const select = hash => {
  const part = hash.length > 1 && document.getElementById(hash.slice(1));
  if (!part) return false;
  const row = rows.find(r => r === part || part.matches('li') && part.contains(r));
  if (row) row.focus({ preventScroll:true });
  (row ? row.closest('li') : part).scrollIntoView({ block:row ? 'center' : 'start', behavior:calm.matches ? 'auto' : 'smooth' });
  return true;
};
// The browser clears focus when it jumps to the address's #part, so wait for that.
addEventListener('load', () => requestAnimationFrame(() => select(location.hash)));
addEventListener('popstate', () => requestAnimationFrame(() => select(location.hash)));
for (const a of document.querySelectorAll('nav a')) a.addEventListener('click', e => {
  if (!rows.length || e.metaKey || e.ctrlKey || e.shiftKey || !select(a.hash)) return;
  e.preventDefault(); history.pushState(null,'',a.hash);
});
}

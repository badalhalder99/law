/* ===========================================================================
   components/accordion.js — behaviour for the markup render.js accordion()
   produces. Used by practice FAQs, fee structures, process steps and careers.

   The panel animates grid-template-rows 0fr → 1fr, so nothing here touches
   height, and the content is never display:none — it stays in the accessibility
   tree with the trigger's aria-expanded describing its state.
   =========================================================================== */

const OPEN = 'true';

function toggle(trigger, force) {
  const panel = document.getElementById(trigger.getAttribute('aria-controls'));
  if (!panel) return;
  const isOpen = trigger.getAttribute('aria-expanded') === OPEN;
  const next = force === undefined ? !isOpen : force;
  trigger.setAttribute('aria-expanded', String(next));
  panel.dataset.open = String(next);
}

/**
 * Binds every [data-accordion] inside `root`. Returns a teardown function the
 * view's destroy() must call.
 *
 * `single: true` closes siblings — right for a fee explainer, wrong for an FAQ
 * where a visitor compares two answers.
 */
export function initAccordions(root = document, { single = false } = {}) {
  const groups = [...root.querySelectorAll('[data-accordion]')];
  if (!groups.length) return () => {};

  const onClick = (e) => {
    const trigger = e.target.closest('.accordion__trigger');
    if (!trigger || !groups.some((g) => g.contains(trigger))) return;

    if (single) {
      const group = groups.find((g) => g.contains(trigger));
      group.querySelectorAll('.accordion__trigger').forEach((other) => {
        if (other !== trigger) toggle(other, false);
      });
    }
    toggle(trigger);
  };

  /* Up/Down move between headers within a group; Home/End jump to the ends.
     Left to the browser: Tab, Enter and Space, which already work on <button>. */
  const onKeydown = (e) => {
    const trigger = e.target.closest('.accordion__trigger');
    if (!trigger) return;
    const group = groups.find((g) => g.contains(trigger));
    if (!group) return;

    const triggers = [...group.querySelectorAll('.accordion__trigger')];
    const i = triggers.indexOf(trigger);
    let next = -1;

    if (e.key === 'ArrowDown') next = (i + 1) % triggers.length;
    else if (e.key === 'ArrowUp') next = (i - 1 + triggers.length) % triggers.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = triggers.length - 1;
    else return;

    e.preventDefault();
    triggers[next].focus();
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);

  return () => {
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
  };
}

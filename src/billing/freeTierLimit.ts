// Tells someone who is working in another tab that today's free minutes are used and detection has stopped.
// Always: the tab's title, until they come back to it. Also a system notification where the person already allowed
// them (the Reminders setting asks for it) and in the desktop app. Nothing asks for a permission here.

import { t } from '../i18n/scopes/billing';

export function announceLimit(limitMinutes: number): void {
  const title = t('plan.free.badge');
  const body = t('freeTier.reached', { minutes: limitMinutes });
  if (window.electronAPI) window.electronAPI.notify(title, body);
  if (!document.hidden) return; // the line above the detector says it
  // A few seconds later: stopping detection puts the page's own title back first.
  const before = document.title;
  const timer = window.setTimeout(() => { if (document.hidden) document.title = body; }, 4000);
  const back = () => {
    if (document.hidden) return;
    window.clearTimeout(timer);
    if (document.title === body) document.title = before;
    document.removeEventListener('visibilitychange', back);
  };
  document.addEventListener('visibilitychange', back);
  if (!window.electronAPI && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body, icon: '/icons/icon-192x192.png', tag: 'free-minutes' });
    } catch { /* Chrome on Android only allows notifications from the service worker */ }
  }
}

// "Install app": uses the browser's own install box where there is one, and shows the steps where there is not (iPhone).
import React, { useState, useSyncExternalStore } from 'react';
import { Download } from 'lucide-react';
import { CAN_PRINT, PREVIEW, toast } from './lib.jsx';
import { Dialog } from './ui.jsx';

let ask = null;
const subs = new Set(), tell = () => subs.forEach(f => f());
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; tell(); });
addEventListener('appinstalled', () => { ask = null; tell(); toast('EmaSwati Careers is installed'); });
// CAN_PRINT is false only inside the Claude preview frame, where apps cannot be installed.
if (CAN_PRINT && 'serviceWorker' in navigator) navigator.serviceWorker.register(PREVIEW ? 'sw.js' : '/sw.js').catch(() => { /* the site works without it */ });

const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const InstallLink = () => {
  const [open, setOpen] = useState(false);
  useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), () => ask);
  if (!CAN_PRINT || installed()) return null;
  const click = async () => { if (!ask) return setOpen(true); const a = ask; ask = null; await a.prompt(); tell(); };
  return <><button type="button" className="install" onClick={click}><Download size={18} />Install the app</button>
    {open && <Dialog title="Install EmaSwati Careers" onClose={() => setOpen(false)}><div className="prose install-steps">
      <h3>iPhone or iPad</h3><ol><li>Open this site in Safari.</li><li>Tap Share.</li><li>Tap Add to Home Screen, then Add.</li></ol>
      <h3>Android</h3><ol><li>Open this site in Chrome.</li><li>Tap the three dots.</li><li>Tap Install app or Add to Home screen.</li></ol>
      <h3>Computer</h3><ol><li>Open this site in Chrome or Edge.</li><li>Click the install icon at the end of the address bar.</li></ol>
      <p className="muted">A CV you started in the browser may not appear in the installed app, because each keeps its own copy.</p></div></Dialog>}</>;
};

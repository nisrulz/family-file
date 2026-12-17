/** Entry point. Styles and the root component are bundled by Vite. */
import '../assets/css/base.css';
import '../assets/css/icons.css';
import '../assets/css/components.css';
import '../assets/css/wizard.css';
import '../assets/css/print.css';

import { createApp } from 'vue';
import App from './app/App.vue';
import { getBrowserStorage } from './lib/storage.js';
import { initialTheme, loadPrefs } from './lib/prefs.js';

// Set the saved theme before mount so light mode does not flash dark.
document.documentElement.dataset.theme = initialTheme(loadPrefs(getBrowserStorage()));

function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // The app works online without the offline cache.
    });
  });
}

const root = document.getElementById('app');
createApp(App).mount(root);
root.dataset.ready = '1';
registerServiceWorker();

const bootError = document.getElementById('boot-error');
if (bootError) bootError.hidden = true;

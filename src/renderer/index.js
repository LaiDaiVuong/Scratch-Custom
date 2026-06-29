// This file does async imports of the heavy JSX, especially app.jsx, to avoid blocking the first render.
// The main index.html just contains a loading/splash screen which will display while this import loads.

import {ipcRenderer} from 'electron';

import {createRoot} from 'react-dom/client';
import log from '../common/log.js';

ipcRenderer.on('ready-to-show', () => {
    // Start without any element in focus, otherwise the first link starts with focus and shows an orange box.
    // We shouldn't disable that box or the focus behavior in case someone wants or needs to navigate that way.
    // This seems like a hack... maybe there's some better way to do avoid any element starting with focus?
    document.activeElement.blur();
});

function displayError(err) {
    const appTarget = document.getElementById('app');
    if (appTarget && !document.getElementById('global-error')) {
        appTarget.innerHTML = `<div id="global-error" style="color:red; font-size:20px; padding:20px; background:white; position:absolute; top:0; left:0; right:0; bottom:0; z-index:9999; overflow:auto;">
            <b>Global Error:</b><br/>
            <pre>${err && err.stack ? err.stack : (err && err.message ? err.message : String(err))}</pre>
        </div>`;
    }
}
window.addEventListener('error', event => displayError(event.error || event.message));
window.addEventListener('unhandledrejection', event => displayError(event.reason));

const route = new URLSearchParams(window.location.search).get('route') || 'app';
let routeModulePromise;
switch (route) {
case 'app':
    routeModulePromise = import('./app.jsx');
    break;
case 'about':
    routeModulePromise = import('./about.jsx');
    break;
case 'privacy':
    routeModulePromise = import('./privacy.jsx');
    break;
case 'usb':
    routeModulePromise = import('./usb.jsx');
    break;
}

routeModulePromise.then(routeModule => {
    const appTarget = document.getElementById('app');
    const routeElement = routeModule.default;
    const root = createRoot(appTarget);
    root.render(routeElement);
}).catch(error => {
    log.error('Error rendering app: ', error);
    const appTarget = document.getElementById('app');
    if (appTarget) {
        appTarget.innerHTML = `<div style="color:red; font-size:20px; padding:20px; background:white;">Error loading app:<br/><pre>${error.stack || error.message || error}</pre></div>`;
    }
});

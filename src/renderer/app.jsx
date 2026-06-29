import React from 'react';
import {compose} from 'redux';
import GUI, {AppStateHOC} from '@scratch/scratch-gui';

import ScratchDesktopAppStateHOC from './ScratchDesktopAppStateHOC.jsx';
import ScratchDesktopGUIHOC from './ScratchDesktopGUIHOC.jsx';
import styles from './app.css';

// Import the custom logo
import customLogo from '../../logo.png';

const appTarget = document.getElementById('app');
appTarget.className = styles.app || 'app';

GUI.setAppElement(appTarget);

// Observer to replace the logo and inject paint editor button
const observer = new MutationObserver(() => {
    // 1. Logo replacement
    const logoImg = document.getElementById('logo_img');
    if (logoImg && logoImg.src !== customLogo) {
        logoImg.src = customLogo;
        // Make it slightly larger as requested
        logoImg.style.height = '40px';
        logoImg.style.width = 'auto';
    }

    // 2. Inject Background Removal Button Container
    // We look for the mode selector or zoom controls in the paint editor
    const modeTools = document.querySelector('div[class^="paint-editor_mode-selector_"]');
    if (modeTools && !document.getElementById('bg-removal-btn-container')) {
        // Create container
        const bgRemovalBtnContainer = document.createElement('div');
        bgRemovalBtnContainer.id = 'bg-removal-btn-container';
        
        // Append it next to the mode selector (which contains "Costumes" input)
        modeTools.parentElement.appendChild(bgRemovalBtnContainer);
        
        // Dispatch event for React to render into it
        window.dispatchEvent(new CustomEvent("RENDER_BG_REMOVAL", { detail: bgRemovalBtnContainer }));
    }
});
observer.observe(document.body, { childList: true, subtree: true });

// note that redux's 'compose' function is just being used as a general utility to make
// the hierarchy of HOC constructor calls clearer here; it has nothing to do with redux's
// ability to compose reducers.
const WrappedGui = compose(
    ScratchDesktopAppStateHOC,
    AppStateHOC,
    ScratchDesktopGUIHOC
)(GUI);

export default <WrappedGui />;

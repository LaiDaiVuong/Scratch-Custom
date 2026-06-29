export const ipcRenderer = {
    invoke: () => Promise.resolve(null),
    on: () => {},
    send: () => {},
    sendSync: (channel) => {
        if (channel === 'getTelemetryDidOptIn') return true;
        return null;
    },
    removeListener: () => {}
};

export const remote = {
    dialog: {
        showMessageBox: () => {}
    },
    getCurrentWindow: () => {}
};

export default {
    ipcRenderer,
    remote
};

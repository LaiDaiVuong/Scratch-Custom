import {ipcRenderer, remote} from 'electron';
import bindAll from 'lodash.bindall';
import omit from 'lodash.omit';
import PropTypes from 'prop-types';
import React from 'react';
import {connect} from 'react-redux';

import {
    GUIComponent,
    LoadingStates,
    onFetchedProjectData,
    onLoadedProject,
    defaultProjectId,
    requestNewProject,
    requestProjectUpload,
    setProjectId,
    openLoadingProject,
    closeLoadingProject,
    openTelemetryModal
} from '@scratch/scratch-gui';

import ElectronStorageHelper from '../common/ElectronStorageHelper';

import showPrivacyPolicy from './showPrivacyPolicy';

import SearchOnlineModal from './search-online-modal/search-online-modal.jsx';
import ReactDOM from 'react-dom';
import BackgroundRemovalTool from './background-removal-tool/background-removal-tool.jsx';
import LearningModal from './learning-modal/learning-modal.jsx';
import './custom-menubar.css';

/**
 * Higher-order component to add desktop logic to the GUI.
 * @param {Component} WrappedComponent - a GUI-like component to wrap.
 * @returns {Component} - a component similar to GUI with desktop-specific logic added.
 */
const ScratchDesktopGUIHOC = function (WrappedComponent) {
    class ScratchDesktopGUIComponent extends React.Component {
        constructor (props) {
            super(props);
            bindAll(this, [
                'handleProjectTelemetryEvent',
                'handleSetTitleFromSave',
                'handleStorageInit',
                'handleUpdateProjectTitle',
                'handleOpenSearchModalSprite',
                'handleOpenSearchModalBackdrop',
                'handleCloseSearchModal',
                'handleRenderBgRemoval',
                'handleOpenLearningModal',
                'handleCloseLearningModal',
                'handleToggleLearningModal'
            ]);
            if (this.props.vm && !this.props.vm._isPatchedForDefaultProject) {
                const vm = this.props.vm;
                const storage = vm.runtime.storage;
                
                try {
                    const isWeb = typeof window !== 'undefined' && !window.process;
                    if (isWeb) {
                        storage.addHelper({
                            load: (assetType, assetId, dataFormat) => {
                                if (assetId === 'c4ca52fbd75362bb0bc8cad5c51522c5') {
                                    return fetch(`static/fetched/${assetId}.${dataFormat}`)
                                        .then(res => {
                                            if (!res.ok) throw new Error('Not found');
                                            return res.arrayBuffer();
                                        })
                                        .then(buffer => new storage.Asset(assetType, assetId, dataFormat, new Uint8Array(buffer)));
                                }
                                // Let the builtinHelper handle the rest
                                return null;
                            }
                        });
                    } else {
                        const fs = require('fs');
                        const path = require('path');
                        const mrHienPath = path.resolve(__static, 'fetched', 'b31ebc552bf9b169cecca3429f7de573.svg');
                        const saoVietPath = path.resolve(__static, 'fetched', '90bc7be9f0aa831007e41d6917917640.svg');
                        const saoVietBgPath = path.resolve(__static, 'fetched', 'c4ca52fbd75362bb0bc8cad5c51522c5.png');
                        
                        const mrHienData = fs.existsSync(mrHienPath) ? fs.readFileSync(mrHienPath) : null;
                        const saoVietData = fs.existsSync(saoVietPath) ? fs.readFileSync(saoVietPath) : null;
                        const saoVietBgData = fs.existsSync(saoVietBgPath) ? fs.readFileSync(saoVietBgPath) : null;
                        
                        storage.addHelper({
                            load: (assetType, assetId, dataFormat) => {
                                if (assetId === 'b31ebc552bf9b169cecca3429f7de573' && mrHienData) {
                                    return Promise.resolve(new storage.Asset(assetType, assetId, dataFormat, mrHienData));
                                }
                                if (assetId === '90bc7be9f0aa831007e41d6917917640' && saoVietData) {
                                    return Promise.resolve(new storage.Asset(assetType, assetId, dataFormat, saoVietData));
                                }
                                if (assetId === 'c4ca52fbd75362bb0bc8cad5c51522c5' && saoVietBgData) {
                                    return Promise.resolve(new storage.Asset(assetType, assetId, dataFormat, saoVietBgData));
                                }
                                return null; // Return null so it falls through to other helpers
                            }
                        });
                    }
                } catch (e) {
                    console.error('Failed to inject custom assets:', e);
                }

                const originalLoadProject = vm.loadProject.bind(vm);
                vm.loadProject = function(project) {
                    let projectStr = typeof project === 'string' ? project : JSON.stringify(project);
                    if (projectStr.includes('bcf454acf82e4504149f7ffe07081dbc') && projectStr.includes('0fb9be3e8397c983338cb71dc84d0b25')) {
                        console.log('Intercepted default project load. Patching...');
                        try {
                            let p = JSON.parse(projectStr);
                            let sprite = p.targets.find(t => t.name === 'Sprite1' || t.name === 'Nhân vật 1' || t.isStage === false);
                            if (sprite) {
                                sprite.name = 'Mr Hien';
                                sprite.x = 0;
                                sprite.y = -40;
                                sprite.costumes = [{
                                    assetId: 'b31ebc552bf9b169cecca3429f7de573',
                                    name: 'Mr Hien',
                                    bitmapResolution: 1,
                                    md5ext: 'b31ebc552bf9b169cecca3429f7de573.svg',
                                    dataFormat: 'svg',
                                    rotationCenterX: 44,
                                    rotationCenterY: 139
                                }];
                            }
                            let stage = p.targets.find(t => t.isStage === true);
                            if (stage) {
                                stage.costumes = [{
                                    assetId: 'c4ca52fbd75362bb0bc8cad5c51522c5',
                                    name: 'SaoViet',
                                    bitmapResolution: 2,
                                    md5ext: 'c4ca52fbd75362bb0bc8cad5c51522c5.png',
                                    dataFormat: 'png',
                                    rotationCenterX: 480,
                                    rotationCenterY: 360
                                }];
                            }
                            projectStr = JSON.stringify(p);
                            project = typeof project === 'string' ? projectStr : p;
                        } catch (e) {
                            console.error('Failed to patch default project:', e);
                        }
                    }
                    return originalLoadProject(project);
                };
                vm._isPatchedForDefaultProject = true;
            }

            this.state = {
                searchModalVisible: false,
                searchModalType: null, // 'sprite' or 'backdrop'
                isLearningModalOpen: false
            };

            this.props.onLoadingStarted();
            ipcRenderer.invoke('get-initial-project-data').then(initialProjectData => {
                const hasInitialProject = initialProjectData && (initialProjectData.length > 0);
                this.props.onHasInitialProject(hasInitialProject, this.props.loadingState);
                if (!hasInitialProject) {
                    this.props.onLoadingCompleted();
                    return;
                }
                this.props.vm.loadProject(initialProjectData).then(
                    () => {
                        this.props.onLoadingCompleted();
                        this.props.onLoadedProject(this.props.loadingState, true);
                    },
                    e => {
                        this.props.onLoadingCompleted();
                        this.props.onLoadedProject(this.props.loadingState, false);
                        remote.dialog.showMessageBox(remote.getCurrentWindow(), {
                            type: 'error',
                            title: 'Failed to load project',
                            message: 'Invalid or corrupt project file.',
                            detail: e.message
                        });

                        // this effectively sets the default project ID
                        // TODO: maybe setting the default project ID should be implicit in `requestNewProject`
                        this.props.onHasInitialProject(false, this.props.loadingState);

                        // restart as if we didn't have an initial project to load
                        this.props.onRequestNewProject();
                    }
                );
            });
        }
        componentDidMount () {
            ipcRenderer.on('setTitleFromSave', this.handleSetTitleFromSave);
            window.addEventListener('OPEN_SEARCH_ONLINE_MODAL_SPRITE', this.handleOpenSearchModalSprite);
            window.addEventListener('OPEN_SEARCH_ONLINE_MODAL_BACKDROP', this.handleOpenSearchModalBackdrop);
            window.addEventListener('RENDER_BG_REMOVAL', this.handleRenderBgRemoval);
            window.addEventListener('OPEN_LEARNING_MODAL', this.handleOpenLearningModal);

            if (this.props.onSetDynamicAssets) {
                this.props.onSetDynamicAssets({
                    sprites: [
                        {
                            "name": "Mr Hien",
                            "tags": ["people", "custom"],
                            "isStage": false,
                            "variables": {},
                            "costumes": [{
                                "assetId": "b31ebc552bf9b169cecca3429f7de573",
                                "name": "Mr Hien",
                                "bitmapResolution": 1,
                                "md5ext": "b31ebc552bf9b169cecca3429f7de573.svg",
                                "dataFormat": "svg",
                                "rotationCenterX": 44,
                                "rotationCenterY": 139
                            }],
                            "sounds": [],
                            "blocks": {}
                        }
                    ],
                    backdrops: [
                        {
                            "name": "SaoViet",
                            "tags": ["custom"],
                            "assetId": "c4ca52fbd75362bb0bc8cad5c51522c5",
                            "md5ext": "c4ca52fbd75362bb0bc8cad5c51522c5.png",
                            "dataFormat": "png",
                            "bitmapResolution": 2,
                            "rotationCenterX": 480,
                            "rotationCenterY": 360
                        }
                    ]
                });
            }
        }
        componentWillUnmount () {
            ipcRenderer.removeListener('setTitleFromSave', this.handleSetTitleFromSave);
            window.removeEventListener('OPEN_SEARCH_ONLINE_MODAL_SPRITE', this.handleOpenSearchModalSprite);
            window.removeEventListener('OPEN_SEARCH_ONLINE_MODAL_BACKDROP', this.handleOpenSearchModalBackdrop);
            window.removeEventListener('RENDER_BG_REMOVAL', this.handleRenderBgRemoval);
            window.removeEventListener('OPEN_LEARNING_MODAL', this.handleOpenLearningModal);
        }
        handleRenderBgRemoval (e) {
            if (e.detail) {
                ReactDOM.render(<BackgroundRemovalTool vm={this.props.vm} />, e.detail);
            }
        }
        handleOpenLearningModal () {
            this.setState({isLearningModalOpen: true});
        }
        handleCloseLearningModal () {
            this.setState({isLearningModalOpen: false});
        }
        handleToggleLearningModal () {
            this.setState(prev => ({isLearningModalOpen: !prev.isLearningModalOpen}));
        }
        handleClickAbout () {
            ipcRenderer.send('open-about-window');
        }
        handleOpenSearchModalSprite () {
            this.setState({searchModalVisible: true, searchModalType: 'sprite'});
        }
        handleOpenSearchModalBackdrop () {
            this.setState({searchModalVisible: true, searchModalType: 'backdrop'});
        }
        handleCloseSearchModal () {
            this.setState({searchModalVisible: false, searchModalType: null});
        }
        handleProjectTelemetryEvent (event, metadata) {
            ipcRenderer.send(event, metadata);
        }
        handleSetTitleFromSave (event, args) {
            this.handleUpdateProjectTitle(args.title);
        }
        handleStorageInit (storageInstance) {
            storageInstance.addHelper(new ElectronStorageHelper(storageInstance));
        }
        handleUpdateProjectTitle (newTitle) {
            this.setState({projectTitle: newTitle});
        }
        render () {
            const childProps = omit(this.props, Object.keys(ScratchDesktopGUIComponent.propTypes));
            const sidebarOpen = this.state.isLearningModalOpen;
            const SIDEBAR_W = 320;

            return (<React.Fragment>
                {/* Flex container: sidebar + scratch content side by side */}
                <div style={{
                    display: 'flex',
                    width: '100vw',
                    height: '100vh',
                    overflow: 'hidden',
                    position: 'relative'
                }}>
                    {/* Sidebar panel */}
                    <div style={{
                        width: sidebarOpen ? `${SIDEBAR_W}px` : '0px',
                        minWidth: sidebarOpen ? `${SIDEBAR_W}px` : '0px',
                        height: '100vh',
                        overflow: 'hidden',
                        flexShrink: 0,
                        transition: 'width 0.32s cubic-bezier(0.4,0,0.2,1), min-width 0.32s cubic-bezier(0.4,0,0.2,1)',
                        background: '#1a1d2e',
                        position: 'relative',
                        zIndex: 1000
                    }}>
                        <LearningModal
                            isOpen={sidebarOpen}
                            onClose={this.handleCloseLearningModal}
                            onOpen={this.handleOpenLearningModal}
                        />
                    </div>

                    {/* Scratch GUI - takes remaining space */}
                    <div style={{
                        flex: 1,
                        minWidth: 0,
                        height: '100vh',
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <WrappedComponent
                            canEditTitle
                            canModifyCloudData={false}
                            canSave={false}
                            onClickAbout={[
                                {
                                    title: 'About',
                                    onClick: () => this.handleClickAbout()
                                },
                                {
                                    title: 'Privacy Policy',
                                    onClick: () => showPrivacyPolicy()
                                },
                                {
                                    title: 'Data Settings',
                                    onClick: () => this.props.onTelemetrySettingsClicked()
                                }
                            ]}
                            onProjectTelemetryEvent={this.handleProjectTelemetryEvent}
                            onShowPrivacyPolicy={showPrivacyPolicy}
                            onStorageInit={this.handleStorageInit}
                            onUpdateProjectTitle={this.handleUpdateProjectTitle}
                            platform="DESKTOP"

                            // allow passed-in props to override any of the above
                            {...childProps}
                        />
                    </div>
                </div>

                {this.state.searchModalVisible && (
                    <SearchOnlineModal
                        vm={this.props.vm}
                        type={this.state.searchModalType}
                        onRequestClose={this.handleCloseSearchModal}
                    />
                )}
            </React.Fragment>);
        }
    }

    ScratchDesktopGUIComponent.propTypes = {
        loadingState: PropTypes.oneOf(LoadingStates),
        onFetchedInitialProjectData: PropTypes.func,
        onHasInitialProject: PropTypes.func,
        onLoadedProject: PropTypes.func,
        onLoadingCompleted: PropTypes.func,
        onLoadingStarted: PropTypes.func,
        onRequestNewProject: PropTypes.func,
        onTelemetrySettingsClicked: PropTypes.func,
        onSetDynamicAssets: PropTypes.func,
        vm: GUIComponent.WrappedComponent.propTypes.vm
    };
    const mapStateToProps = state => {
        const loadingState = state.scratchGui.projectState.loadingState;
        return {
            loadingState: loadingState,
            vm: state.scratchGui.vm
        };
    };
    const mapDispatchToProps = dispatch => ({
        onLoadingStarted: () => dispatch(openLoadingProject()),
        onLoadingCompleted: () => dispatch(closeLoadingProject()),
        onHasInitialProject: (hasInitialProject, loadingState) => {
            if (hasInitialProject) {
                // emulate sb-file-uploader
                return dispatch(requestProjectUpload(loadingState));
            }

            // `createProject()` might seem more appropriate but it's not a valid state transition here
            // setting the default project ID is a valid transition from NOT_LOADED and acts like "create new"
            return dispatch(setProjectId(defaultProjectId));
        },
        onFetchedInitialProjectData: (projectData, loadingState) =>
            dispatch(onFetchedProjectData(projectData, loadingState)),
        onLoadedProject: (loadingState, loadSuccess) => {
            const canSaveToServer = false;
            return dispatch(onLoadedProject(loadingState, canSaveToServer, loadSuccess));
        },
        onRequestNewProject: () => dispatch(requestNewProject(false)),
        onTelemetrySettingsClicked: () => dispatch(openTelemetryModal()),
        onSetDynamicAssets: (dynamicAssets) => dispatch({
            type: 'scratch-gui/dynamic-assets/SET_DYNAMIC_ASSETS',
            dynamicAssets
        })
    });

    return connect(mapStateToProps, mapDispatchToProps)(ScratchDesktopGUIComponent);
};

export default ScratchDesktopGUIHOC;

import React from 'react';
import PropTypes from 'prop-types';
import { removeBackground } from '@imgly/background-removal';
import styles from './background-removal-tool.css';

const MagicWandIcon = () => (
    <svg width="24" height="24" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path fill="#FFD700" d="M9.5 9.625l-0.906 2.906-0.875-2.906-2.906-0.906 2.906-0.875 0.875-2.938 0.906 2.938 2.906 0.875z" />
        <path fill="#00CED1" d="M14.563 8.031l-0.438 1.469-0.5-1.469-1.438-0.469 1.438-0.438 0.5-1.438 0.438 1.438 1.438 0.438z" />
        <path fill="#8B4513" d="M0.281 24l17.906-17.375c0.125-0.156 0.313-0.25 0.531-0.25 0.281-0.031 0.563 0.063 0.781 0.281 0.094 0.063 0.219 0.188 0.406 0.344 0.344 0.313 0.719 0.688 1 1.063 0.125 0.188 0.188 0.344 0.188 0.5 0.031 0.313-0.063 0.594-0.25 0.781l-17.906 17.438c-0.156 0.156-0.344 0.219-0.563 0.25-0.281 0.031-0.563-0.063-0.781-0.281-0.094-0.094-0.219-0.188-0.406-0.375-0.344-0.281-0.719-0.656-0.969-1.063-0.125-0.188-0.188-0.375-0.219-0.531-0.031-0.313 0.063-0.563 0.281-0.781z" />
        <path fill="#9370DB" d="M14.656 11.375l1.313 1.344 4.156-4.031-1.313-1.375z" />
        <path fill="#FF69B4" d="M5.938 13.156l-0.406 1.438-0.438-1.438-1.438-0.469 1.438-0.438 0.438-1.469 0.406 1.469 1.5 0.438z" />
        <path fill="#32CD32" d="M20.5 12.063l0.469 1.469 1.438 0.438-1.438 0.469-0.469 1.438-0.469-1.438-1.438-0.469 1.438-0.438z" />
    </svg>
);

class BackgroundRemovalTool extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isProcessing: false,
            error: null
        };
        this.handleRemoveBackground = this.handleRemoveBackground.bind(this);
    }

    async handleRemoveBackground() {
        if (!this.props.vm) return;
        
        const target = this.props.vm.editingTarget;
        if (!target) return;
        
        const currentCostumeIndex = target.currentCostume;
        const costume = target.getCostumes()[currentCostumeIndex];
        if (!costume || !costume.asset) return;

        if (costume.dataFormat === 'svg') {
            alert('Tính năng tách nền AI chỉ hoạt động trên ảnh Bitmap (PNG, JPG). Ảnh Vector (SVG) vốn đã có nền trong suốt. Hãy chuyển sang chế độ Bitmap hoặc dùng ảnh chụp!');
            return;
        }

        this.setState({ isProcessing: true, error: null });

        try {
            const dataFormat = costume.dataFormat;
            let blob;
            if (dataFormat === 'png') {
                blob = new Blob([costume.asset.data], { type: 'image/png' });
            } else if (dataFormat === 'jpg' || dataFormat === 'jpeg') {
                blob = new Blob([costume.asset.data], { type: 'image/jpeg' });
            } else {
                throw new Error('Định dạng ảnh không được hỗ trợ: ' + dataFormat);
            }

            const config = {
                publicPath: window.location.origin + '/static/models/',
                model: 'medium'
            };
            const imageBlob = await removeBackground(blob, config);
            
            const reader = new FileReader();
            reader.readAsDataURL(imageBlob);
            reader.onloadend = () => {
                const dataUrl = reader.result;
                const img = new Image();
                img.src = dataUrl;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);
                    const imageData = ctx.getImageData(0, 0, img.width, img.height);

                    this.props.vm.updateBitmap(
                        currentCostumeIndex,
                        imageData,
                        costume.rotationCenterX,
                        costume.rotationCenterY,
                        costume.bitmapResolution || 2
                    );
                    this.props.vm.emitTargetsUpdate();
                    
                    // Force Paint Editor refresh by rapidly switching tabs
                    const tabs = document.querySelectorAll('li[role="tab"]');
                    if (tabs && tabs.length >= 2) {
                        const triggerEvents = (el) => {
                            el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
                            el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
                            el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
                        };
                        triggerEvents(tabs[0]);
                        setTimeout(() => {
                            triggerEvents(tabs[1]);
                        }, 500);
                    }
                    
                    this.setState({ isProcessing: false });
                };
            };
        } catch (error) {
            console.error('Background removal error:', error);
            const errorMsg = error.message || error.toString();
            alert('Lỗi Tách Nền: ' + errorMsg);
            this.setState({ isProcessing: false, error: 'Tách nền thất bại' });
        }
    }

    render() {
        return (
            <div className={styles.buttonContainer}>
                <button 
                    className={styles.button}
                    onClick={this.handleRemoveBackground}
                    disabled={this.state.isProcessing}
                    title="Xóa phông nền bằng AI"
                >
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px' }}>
                        <div style={{ opacity: this.state.isProcessing ? 0.3 : 1, transition: 'opacity 0.2s', display: 'flex' }}>
                            <MagicWandIcon />
                        </div>
                        {this.state.isProcessing && (
                            <div className={styles.spinnerOverlay}></div>
                        )}
                    </div>
                </button>
                {this.state.error && <div className={styles.error}>{this.state.error}</div>}
            </div>
        );
    }
}

BackgroundRemovalTool.propTypes = {
    vm: PropTypes.object.isRequired
};

export default BackgroundRemovalTool;

import React from 'react';
import PropTypes from 'prop-types';
import styles from './search-online-modal.css';

class SearchOnlineModal extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            query: '',
            results: [],
            loading: false,
            source: 'wikimedia',
            page: 1,
            hasMore: false,
            error: null
        };
        this.handleSearch = this.handleSearch.bind(this);
        this.handleSelectImage = this.handleSelectImage.bind(this);
        this.handleLoadMore = this.handleLoadMore.bind(this);
    }

    handleKeyDown (e) {
        if (e.key === 'Enter') {
            this.handleSearch();
        }
    }

    handleLoadMore () {
        this.handleSearch(true);
    }

    handleSearch (isLoadMore = false) {
        if (!this.state.query) return;
        
        const newPage = isLoadMore ? this.state.page + 1 : 1;
        this.setState({ 
            loading: true, 
            error: null, 
            page: newPage,
            results: isLoadMore ? this.state.results : []
        });
        
        let apiUrl = '';
        if (this.state.source === 'wikimedia') {
            const offset = (newPage - 1) * 20;
            apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(this.state.query)}&gsrnamespace=6&gsrlimit=20&gsroffset=${offset}&prop=imageinfo&iiprop=url&format=json&origin=*`;
        } else if (this.state.source === 'openverse') {
            apiUrl = `https://api.openverse.engineering/v1/images/?q=${encodeURIComponent(this.state.query)}&page=${newPage}&page_size=20`;
        }

        fetch(apiUrl)
            .then(res => {
                if (!res.ok) throw new Error('Search failed');
                return res.json();
            })
            .then(data => {
                let newImages = [];
                let hasMore = false;

                if (this.state.source === 'wikimedia') {
                    if (data && data.query && data.query.pages) {
                        const pages = Object.values(data.query.pages);
                        pages.forEach(page => {
                            if (page.imageinfo && page.imageinfo[0] && page.imageinfo[0].url) {
                                const url = page.imageinfo[0].url;
                                if (url.match(/\.(png|jpe?g|svg)$/i)) {
                                    newImages.push({ url: url, thumbnail: url });
                                }
                            }
                        });
                        hasMore = data.continue !== undefined;
                    }
                } else if (this.state.source === 'openverse') {
                    if (data && data.results) {
                        newImages = data.results.map(r => ({
                            url: r.url,
                            thumbnail: r.thumbnail || r.url
                        }));
                        hasMore = newPage < (data.page_count || 1);
                    }
                }

                if (newImages.length > 0) {
                    this.setState(prevState => ({ 
                        results: isLoadMore ? [...prevState.results, ...newImages] : newImages, 
                        loading: false,
                        hasMore: hasMore
                    }));
                } else {
                    this.setState({ 
                        loading: false, 
                        hasMore: false,
                        error: isLoadMore ? null : 'Không tìm thấy hình ảnh nào.' 
                    });
                }
            })
            .catch((err) => {
                this.setState({ loading: false, error: 'Lỗi khi tải ảnh. Vui lòng thử lại với từ khóa khác.' });
            });
    }

    handleSelectImage (url) {
        fetch(url)
            .then(res => res.blob())
            .then(async blob => {
                const file = new File([blob], 'image.png', {type: 'image/png'});
                
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);

                // Find all file inputs
                const inputs = document.querySelectorAll('input[type="file"]');
                
                let targetInput = null;
                if (this.props.type === 'sprite') {
                    targetInput = inputs[0]; // First one is usually sprite
                } else if (this.props.type === 'backdrop') {
                    targetInput = inputs[3] || inputs[inputs.length - 1]; // Last one is usually backdrop
                }

                if (targetInput) {
                    targetInput.files = dataTransfer.files;
                    targetInput.dispatchEvent(new Event('change', { bubbles: true }));
                }
                this.props.onRequestClose();
            });
    }

    render () {
        return (
            <div className={styles.modalOverlay}>
                <div className={styles.modalContent}>
                    <div className={styles.header}>
                        <h2>Tìm kiếm Online ({this.props.type === 'sprite' ? 'Nhân vật' : 'Phông nền'})</h2>
                        <button className={styles.closeButton} onClick={this.props.onRequestClose}>X</button>
                    </div>
                    <div className={styles.body}>
                        <div className={styles.searchBar}>
                            <select 
                                className={styles.sourceSelect}
                                value={this.state.source}
                                onChange={e => {
                                    this.setState({ source: e.target.value });
                                    if (this.state.query) {
                                        setTimeout(() => this.handleSearch(false), 0);
                                    }
                                }}
                            >
                                <option value="wikimedia">Wikipedia (Hình ảnh/SVG)</option>
                                <option value="openverse">Openverse (Creative Commons)</option>
                            </select>
                            <input 
                                type="text" 
                                value={this.state.query}
                                onChange={e => this.setState({query: e.target.value})}
                                onKeyDown={e => this.handleKeyDown(e)}
                                placeholder="Nhập từ khóa..."
                            />
                            <button onClick={() => this.handleSearch(false)}>Tìm kiếm</button>
                        </div>
                        <div className={styles.resultsContainer}>
                            <div className={styles.results}>
                                {this.state.error && <p style={{color: 'red', padding: '10px'}}>{this.state.error}</p>}
                                {this.state.results.map((imgData, i) => (
                                    <img 
                                        key={i} 
                                        src={imgData.thumbnail} 
                                        className={styles.resultImage}
                                        onClick={() => this.handleSelectImage(imgData.url)} 
                                        alt="result"
                                    />
                                ))}
                            </div>
                            {this.state.loading && <p>Đang tải...</p>}
                            {this.state.hasMore && !this.state.loading && (
                                <button className={styles.loadMoreButton} onClick={this.handleLoadMore}>
                                    Xem thêm...
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

SearchOnlineModal.propTypes = {
    onRequestClose: PropTypes.func.isRequired,
    type: PropTypes.string,
    vm: PropTypes.object
};

export default SearchOnlineModal;

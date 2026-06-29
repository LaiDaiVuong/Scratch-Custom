import React from 'react';
import styles from './learning-modal.css';
import TutorialOverlay from '../tutorial-overlay/tutorial-overlay.jsx';

// ─── Lesson data ────────────────────────────────────────────────────────────
const LESSONS = [
    {
        id: 1,
        title: 'Lưu và mở dự án',
        icon: '💾',
        tutorials: [
            {key: 'save', label: '▶ Hướng dẫn Lưu file', color: '#4C97FF'},
            {key: 'open', label: '▶ Hướng dẫn Mở file', color: '#34C759'}
        ],
        theory: {
            sections: [
                {
                    num: '1',
                    heading: 'Cách lưu dự án',
                    body: (
                        <div>
                            <p>Để lưu dự án về máy tính:</p>
                            <ol>
                                <li>Nhấn <strong>Tập tin</strong> (góc trên bên trái)</li>
                                <li>Chọn <strong>Lưu về máy tính</strong></li>
                                <li>Đặt tên file (ví dụ: <code>DuAn1.sb3</code>) và chọn thư mục</li>
                                <li>Nhấn <strong>Save</strong></li>
                            </ol>
                            <div className={styles.tip}>
                                <span className={styles.tipIcon}>💡</span>
                                <span>File Scratch có đuôi <code>.sb3</code>. Lưu thường xuyên để không mất dữ liệu!</span>
                            </div>
                        </div>
                    )
                },
                {
                    num: '2',
                    heading: 'Cách mở dự án đã lưu',
                    body: (
                        <div>
                            <p>Để tiếp tục làm việc với dự án cũ:</p>
                            <ol>
                                <li>Vào <strong>Tập tin</strong> (góc trên bên trái)</li>
                                <li>Chọn <strong>Mở từ máy tính</strong></li>
                                <li>Tìm file <code>.sb3</code> → nhấn <strong>Open</strong></li>
                            </ol>
                            <div className={styles.warning}>
                                <span className={styles.tipIcon}>⚠️</span>
                                <span>Không nhấp đúp vào file <code>.sb3</code> từ desktop. Hãy mở Scratch trước rồi chọn <em>Mở từ máy tính</em>!</span>
                            </div>
                        </div>
                    )
                }
            ]
        },
        exercises: [
            {
                num: 1,
                title: 'Lưu dự án đầu tiên',
                desc: 'Tạo một dự án mới, thêm vài khối lệnh bất kỳ rồi lưu về máy với tên "BaiTap1.sb3".',
                hint: 'Dùng Tập tin → Lưu về máy tính'
            },
            {
                num: 2,
                title: 'Mở lại dự án vừa lưu',
                desc: 'Đóng Scratch, mở lại, rồi dùng chức năng "Mở từ máy tính" để tải lại file BaiTap1.sb3 vừa lưu.',
                hint: 'Tập tin → Mở từ máy tính → chọn file .sb3'
            },
            {
                num: 3,
                title: 'Lưu thành tên khác',
                desc: 'Mở dự án BaiTap1.sb3, thay đổi gì đó, rồi lưu lại thành "BaiTap1_v2.sb3" (tạo phiên bản mới).',
                hint: 'Lưu lần nữa với tên khác để tạo bản sao'
            }
        ]
    },
    {
        id: 2,
        title: 'Nhân vật trong Scratch',
        icon: '🐱',
        tutorials: [
            {key: 'add-sprite', label: '▶ Hướng dẫn Thêm nhân vật', color: '#4C97FF'},
            {key: 'add-online-sprite', label: '▶ Tìm kiếm nhân vật Online', color: '#9966FF'}
        ],
        theory: {
            sections: [
                {
                    num: '1',
                    heading: 'Nhân vật là gì?',
                    body: (
                        <div>
                            <p>Nhân vật (<strong>Sprite</strong>) là đối tượng chuyển động, nói chuyện, hay tương tác trên sân khấu. Mỗi nhân vật có thể có nhiều <em>trang phục</em> và chạy các <em>khối lệnh</em> riêng.</p>
                            <div className={styles.tip}>
                                <span className={styles.tipIcon}>💡</span>
                                <span>Nhân vật mặc định là <strong>Mèo Scratch</strong>. Bạn có thể đổi hoặc thêm nhân vật mới bất cứ lúc nào!</span>
                            </div>
                        </div>
                    )
                },
                {
                    num: '2',
                    heading: 'Thêm nhân vật mới',
                    body: (
                        <div>
                            <p>Có 4 cách thêm nhân vật:</p>
                            <ol>
                                <li><strong>Chọn từ thư viện:</strong> Nhấn nút 🐱 dưới góc phải → chọn nhân vật có sẵn</li>
                                <li><strong>Tải lên:</strong> Nhấn mũi tên ↑ → chọn file ảnh từ máy tính</li>
                                <li><strong>Vẽ:</strong> Nhấn icon bút vẽ → vẽ nhân vật tự tay</li>
                                <li><strong>Bất ngờ:</strong> Nhấn icon xúc xắc 🎲 → Scratch chọn ngẫu nhiên</li>
                            </ol>
                        </div>
                    )
                },
                {
                    num: '3',
                    heading: 'Xóa và đổi tên nhân vật',
                    body: (
                        <div>
                            <p>Để <strong>xóa</strong> nhân vật: nhấp chuột phải vào nhân vật trong danh sách → chọn <strong>Xóa</strong> (hoặc nhấn icon thùng rác 🗑️).</p>
                            <p>Để <strong>đổi tên</strong>: nhấn vào ô tên phía trên danh sách nhân vật và gõ tên mới.</p>
                            <div className={styles.warning}>
                                <span className={styles.tipIcon}>⚠️</span>
                                <span>Xóa nhân vật là <em>không thể hoàn tác</em>! Hãy chắc chắn trước khi xóa.</span>
                            </div>
                        </div>
                    )
                },
                {
                    num: '4',
                    heading: 'Sao chép nhân vật',
                    body: (
                        <div>
                            <p>Để sao chép: nhấp chuột phải vào nhân vật trong danh sách → chọn <strong>Sao chép</strong>. Nhân vật mới sẽ xuất hiện với toàn bộ mã lệnh giống nhân vật gốc.</p>
                        </div>
                    )
                }
            ]
        },
        exercises: [
            {
                num: 1,
                title: 'Thêm 2 nhân vật mới',
                desc: 'Thêm ít nhất 2 nhân vật từ thư viện Scratch vào dự án. Đặt tên cho mỗi nhân vật (ví dụ: "Cua", "Bướm").',
                hint: 'Nhấn nút 🐱 ở góc dưới phải khu vực nhân vật'
            },
            {
                num: 2,
                title: 'Vẽ nhân vật của riêng bạn',
                desc: 'Dùng chức năng Vẽ nhân vật để tạo một hình đơn giản (ngôi sao, trái tim...). Lưu dự án lại.',
                hint: 'Nhấn icon bút vẽ ✏️ trong menu thêm nhân vật'
            },
            {
                num: 3,
                title: 'Sắp xếp và dọn sân khấu',
                desc: 'Xóa nhân vật Mèo mặc định. Thêm 3 nhân vật mới, đặt tên rõ ràng, rồi sắp xếp vị trí của chúng trên sân khấu bằng cách kéo thả.',
                hint: 'Kéo thả nhân vật trực tiếp trên sân khấu để di chuyển'
            }
        ]
    },
    {
        id: 3,
        title: 'Phông nền trong Scratch',
        icon: '🖼️',
        tutorials: [
            {key: 'add-backdrop', label: '▶ Hướng dẫn Thêm phông nền', color: '#4C97FF'},
            {key: 'add-online-backdrop', label: '▶ Tìm kiếm phông nền Online', color: '#9966FF'}
        ],
        theory: {
            sections: [
                {
                    num: '1',
                    heading: 'Phông nền là gì?',
                    body: (
                        <div>
                            <p>Phông nền (<strong>Backdrop</strong>) là cảnh quang phía sau các nhân vật trên sân khấu. Nó tạo không gian cho câu chuyện hoặc trò chơi của bạn.</p>
                        </div>
                    )
                },
                {
                    num: '2',
                    heading: 'Thêm phông nền mới',
                    body: (
                        <div>
                            <p>Các cách thêm phông nền cũng tương tự nhân vật:</p>
                            <ol>
                                <li><strong>Chọn từ thư viện:</strong> Nhấn nút 🖼️ ở góc phải dưới khu vực Phông nền</li>
                                <li><strong>Tải lên:</strong> Dùng ảnh có sẵn từ máy tính</li>
                                <li><strong>Tìm kiếm Online:</strong> Bấm "Tìm kiếm Online" để tải ảnh trực tiếp từ internet</li>
                            </ol>
                        </div>
                    )
                }
            ]
        },
        exercises: [
            {
                num: 1,
                title: 'Đổi cảnh cho dự án',
                desc: 'Mở lại dự án có các nhân vật bạn vừa làm. Thêm một phông nền từ thư viện sao cho phù hợp với nhân vật (ví dụ: rừng, biển).',
                hint: 'Dùng nút Chọn một phông nền ở góc phải dưới'
            },
            {
                num: 2,
                title: 'Dùng phông nền Online',
                desc: 'Sử dụng chức năng "Tìm kiếm Online", gõ từ khoá "castle" hoặc "space" để tìm một hình nền đẹp trên mạng và làm phông nền cho sân khấu.',
                hint: 'Rê chuột vào nút Phông nền → Chọn Tìm kiếm Online'
            }
        ]
    },
    {
        id: 4,
        title: 'Âm thanh trong Scratch',
        icon: '🎵',
        tutorials: [
            {key: 'add-sound', label: '▶ Hướng dẫn Thêm âm thanh', color: '#CF63CF'}
        ],
        theory: {
            sections: [
                {
                    num: '1',
                    heading: 'Âm thanh là gì?',
                    body: (
                        <div>
                            <p>Âm thanh giúp dự án của bạn sinh động hơn. Mỗi nhân vật có thể có nhiều âm thanh khác nhau như tiếng mèo kêu, tiếng nhạc, hay tiếng nói.</p>
                        </div>
                    )
                },
                {
                    num: '2',
                    heading: 'Thêm âm thanh',
                    body: (
                        <div>
                            <p>Để thêm âm thanh:</p>
                            <ol>
                                <li>Chọn một nhân vật hoặc phông nền.</li>
                                <li>Chuyển sang thẻ <strong>Âm thanh</strong> ở góc trên bên trái.</li>
                                <li>Nhấn nút 🎵 <strong>Chọn một âm thanh</strong> ở góc dưới bên trái để mở thư viện.</li>
                            </ol>
                        </div>
                    )
                }
            ]
        },
        exercises: [
            {
                num: 1,
                title: 'Thêm âm thanh động vật',
                desc: 'Thêm một nhân vật động vật (chẳng hạn con chó). Chuyển sang thẻ Âm thanh và thêm tiếng sủa (Dog) cho nó từ thư viện.',
                hint: 'Chuyển sang thẻ Âm thanh và bấm nút Chọn một âm thanh'
            }
        ]
    },
    {
        id: 5,
        title: 'Lập trình cho nhân vật',
        icon: '🧩',
        tutorials: [
            {key: 'code-sprite', label: '▶ Hướng dẫn Lập trình', color: '#FFBF00'}
        ],
        theory: {
            sections: [
                {
                    num: '1',
                    heading: 'Lập trình là gì?',
                    body: (
                        <div>
                            <p>Lập trình trong Scratch là quá trình ghép nối các <strong>khối lệnh</strong> lại với nhau để tạo ra các kịch bản hành động cho nhân vật.</p>
                        </div>
                    )
                },
                {
                    num: '2',
                    heading: 'Kéo thả khối lệnh',
                    body: (
                        <div>
                            <p>Để lập trình cho một nhân vật:</p>
                            <ol>
                                <li>Chọn nhân vật đó ở khung danh sách nhân vật.</li>
                                <li>Tìm các khối lệnh theo từng nhóm ở cột bên trái.</li>
                                <li>Kéo khối lệnh ra khu vực trống ở giữa (Khu vực lập trình).</li>
                                <li>Ghép các khối lệnh lại với nhau như xếp hình lego.</li>
                            </ol>
                        </div>
                    )
                }
            ]
        },
        exercises: [
            {
                num: 1,
                title: 'Viết chương trình đầu tiên',
                desc: 'Tạo một chương trình khi bấm vào lá cờ xanh, nhân vật Mèo sẽ nói "Xin chào!" trong 2 giây.',
                hint: 'Dùng khối "khi bấm vào cờ xanh" (Sự kiện) và khối "nói ... trong 2 giây" (Hiển thị)'
            }
        ]
    }
];

// ─── Component ───────────────────────────────────────────────────────────────
class LearningSidebar extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            expandedLesson: 1,
            activeTab: {},
            tutorialKey: null,   // active tutorial key, null = no tutorial
            expandedTheory: {}
        };
        this.startTutorial = this.startTutorial.bind(this);
        this.closeTutorial = this.closeTutorial.bind(this);
        this.toggleTheoryDetails = this.toggleTheoryDetails.bind(this);
    }

    getTab (lessonId) {
        return this.state.activeTab[lessonId] || 'theory';
    }

    toggleLesson (id) {
        this.setState(prev => ({
            expandedLesson: prev.expandedLesson === id ? null : id
        }));
    }

    setTab (lessonId, tab) {
        this.setState(prev => ({
            activeTab: {...prev.activeTab, [lessonId]: tab}
        }));
    }

    toggleTheoryDetails (lessonId) {
        this.setState(prev => ({
            expandedTheory: {
                ...prev.expandedTheory,
                [lessonId]: !prev.expandedTheory[lessonId]
            }
        }));
    }

    startTutorial (key) {
        // Close sidebar first so Scratch UI is fully visible, then start tutorial
        this.props.onClose();
        setTimeout(() => {
            this.setState({tutorialKey: key});
        }, 380);
    }

    closeTutorial () {
        this.setState({tutorialKey: null});
        // Reopen sidebar after tutorial ends
        setTimeout(() => {
            this.props.onOpen();
        }, 200);
    }

    renderTheory (lesson) {
        const isTheoryExpanded = this.state.expandedTheory[lesson.id];
        return (
            <div className={styles.tabContent}>
                {/* Tutorial launcher buttons */}
                {lesson.tutorials && lesson.tutorials.length > 0 && (
                    <div className={styles.tutorialBanner}>
                        <div className={styles.tutorialBannerLabel}>🎮 Thực hành có hướng dẫn</div>
                        <div className={styles.tutorialButtons}>
                            {lesson.tutorials.map(t => (
                                <button
                                    key={t.key}
                                    className={styles.startTutorialBtn}
                                    style={{'--btn-color': t.color}}
                                    onClick={() => this.startTutorial(t.key)}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className={styles.theoryDetailsToggle}>
                    <button 
                        className={styles.detailsToggleBtn}
                        onClick={() => this.toggleTheoryDetails(lesson.id)}
                    >
                        {isTheoryExpanded ? '▼ Thu gọn chi tiết' : '▶ Xem chi tiết'}
                    </button>
                </div>

                {isTheoryExpanded && (
                    <div className={styles.theoryDetailsContent}>
                        {lesson.theory.sections.map(sec => (
                            <div key={sec.num} className={styles.section}>
                                <h3 className={styles.sectionTitle}>
                                    <span className={styles.sectionNum}>{sec.num}</span>
                                    {sec.heading}
                                </h3>
                                {sec.body}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    renderExercises (lesson) {
        return (
            <div className={styles.tabContent}>
                {lesson.exercises && lesson.exercises.length > 0 && (
                    <p className={styles.exerciseIntro}>Hoàn thành {lesson.exercises.length} bài tập dưới đây để luyện tập!</p>
                )}
                {lesson.exercises.map(ex => (
                    <div key={ex.num} className={styles.exerciseCard}>
                        <div className={styles.exerciseHeader}>
                            <span className={styles.exerciseNum}>Bài tập {ex.num}</span>
                            <span className={styles.exerciseBadge}>✦</span>
                        </div>
                        <p className={styles.exerciseTitle}>{ex.title}</p>
                        <p className={styles.exerciseDesc}>{ex.desc}</p>
                        <div className={styles.exerciseHint}>
                            <span>💬</span>
                            <span><em>Gợi ý:</em> {ex.hint}</span>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    render () {
        const {isOpen, onClose, onOpen} = this.props;
        const {expandedLesson, tutorialKey} = this.state;

        return (
            <div className={styles.sidebarRoot}>
                {/* Tutorial overlay (rendered via portal to document.body) */}
                {tutorialKey && (
                    <TutorialOverlay
                        tutorialKey={tutorialKey}
                        onClose={this.closeTutorial}
                    />
                )}

                {/* Toggle Tab */}
                <button
                    className={`${styles.toggleTab} ${isOpen ? styles.toggleTabOpen : ''}`}
                    onClick={isOpen ? onClose : onOpen}
                    title="Bài học Scratch - Tin Học Sao Việt"
                >
                    <svg className={styles.tabIcon} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" />
                    </svg>
                    <span className={styles.tabLabel}>Học tập</span>
                    <span className={styles.tabArrow}>{isOpen ? '◀' : '▶'}</span>
                </button>

                {/* Sidebar body */}
                <div className={styles.sidebarInner}>
                    <div className={styles.sidebarHeader}>
                        <div className={styles.sidebarHeaderTop}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" />
                            </svg>
                            <span>Tin Học Sao Việt</span>
                        </div>
                        <p className={styles.sidebarSubtitle}>Giáo trình Scratch</p>
                    </div>

                    <div className={styles.accordionList}>
                        <div className={styles.lessonNavTitle}>Danh sách bài học</div>

                        {LESSONS.map(lesson => {
                            const isExpanded = expandedLesson === lesson.id;
                            const tab = this.getTab(lesson.id);

                            return (
                                <div key={lesson.id} className={styles.accordionItem}>
                                    <button
                                        className={`${styles.accordionHeader} ${isExpanded ? styles.accordionHeaderActive : ''}`}
                                        onClick={() => this.toggleLesson(lesson.id)}
                                    >
                                        <span className={styles.accordionIcon}>{lesson.icon}</span>
                                        <span className={styles.accordionText}>
                                            <span className={styles.accordionNum}>Bài {lesson.id}</span>
                                            <span className={styles.accordionTitle}>{lesson.title}</span>
                                        </span>
                                        <span className={`${styles.accordionChevron} ${isExpanded ? styles.accordionChevronOpen : ''}`}>
                                            ›
                                        </span>
                                    </button>

                                    {isExpanded && (
                                        <div className={styles.accordionBody}>
                                            <div className={styles.tabs}>
                                                <button
                                                    className={`${styles.tab} ${tab === 'theory' ? styles.tabActive : ''}`}
                                                    onClick={() => this.setTab(lesson.id, 'theory')}
                                                >
                                                    📖 Lý thuyết
                                                </button>
                                                <button
                                                    className={`${styles.tab} ${tab === 'exercise' ? styles.tabActive : ''}`}
                                                    onClick={() => this.setTab(lesson.id, 'exercise')}
                                                >
                                                    ✏️ Bài tập
                                                </button>
                                            </div>
                                            {tab === 'theory' && this.renderTheory(lesson)}
                                            {tab === 'exercise' && this.renderExercises(lesson)}
                                            
                                            <div className={styles.lessonNavigation}>
                                                <button
                                                    className={styles.lessonNavBtn}
                                                    disabled={lesson.id === 1}
                                                    onClick={() => this.toggleLesson(lesson.id - 1)}
                                                >
                                                    ← Bài trước
                                                </button>
                                                <button
                                                    className={styles.lessonNavBtn}
                                                    disabled={lesson.id === LESSONS.length}
                                                    onClick={() => this.toggleLesson(lesson.id + 1)}
                                                >
                                                    Bài sau →
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }
}

export default LearningSidebar;

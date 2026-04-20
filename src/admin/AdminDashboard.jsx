import React, { useState, useEffect, useRef } from 'react';
import AddDestination from './AddDestination';
import AddBachelorette from './AddBachelorette';
import ManageTrips from './ManageTrips';
import styles from './AdminDashboard.module.css';
import logo from '../assets/images/Wanders-XO-Logo.png';
import saturnXLogo from '../assets/images/SaturnXDigitalLogo.png';
import { 
    LayoutDashboard, 
    Users, 
    Lock, 
    PartyPopper, 
    LogOut,
    Menu,
    Clock,
    Calendar as CalendarIcon,
    ShieldAlert,
    ShieldCheck,
    ChevronDown
} from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('manage');
    const [editingTrip, setEditingTrip] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());
    
    // Inactivity / Idle Timer state
    const [isIdle, setIsIdle] = useState(false);
    const [isSecurityOpen, setIsSecurityOpen] = useState(false);
    const [countdown, setCountdown] = useState(30);
    const idleTimeoutRef = useRef(null);
    const warningIntervalRef = useRef(null);
    const childRef = useRef(null);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        
        // Idle detection setup
        resetIdleTimer();
        window.addEventListener('mousemove', resetIdleTimer);
        window.addEventListener('keydown', resetIdleTimer);
        window.addEventListener('click', resetIdleTimer);
        window.addEventListener('scroll', resetIdleTimer);

        return () => {
            clearInterval(timer);
            clearTimeout(idleTimeoutRef.current);
            clearInterval(warningIntervalRef.current);
            window.removeEventListener('mousemove', resetIdleTimer);
            window.removeEventListener('keydown', resetIdleTimer);
            window.removeEventListener('click', resetIdleTimer);
            window.removeEventListener('scroll', resetIdleTimer);
        };
    }, []);

    const resetIdleTimer = () => {
        if (isIdle) return; // Don't reset if already in warning phase
        
        clearTimeout(idleTimeoutRef.current);
        idleTimeoutRef.current = setTimeout(() => {
            startInactivityWarning();
        }, 120000); // 120 seconds
    };

    const startInactivityWarning = () => {
        setIsIdle(true);
        setCountdown(30);
        
        warningIntervalRef.current = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(warningIntervalRef.current);
                    handleAutoLogout();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleAutoLogout = async () => {
        // Attempt auto-save if child component supports it
        if (childRef.current && childRef.current.saveDraft) {
            try {
                await childRef.current.saveDraft();
            } catch (err) {
                console.error("Auto-save failed during timeout:", err);
            }
        }
        handleLogout();
    };

    const stayLoggedIn = () => {
        setIsIdle(false);
        setCountdown(30);
        clearInterval(warningIntervalRef.current);
        resetIdleTimer();
    };

    const handleLogout = () => {
        sessionStorage.removeItem("admin");
        window.location.href = "/admin/login";
    };

    const handleEditFromList = (trip) => {
        setEditingTrip(trip);
        setActiveTab(trip.category);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'manage':
                return <ManageTrips onEdit={handleEditFromList} />;
            case 'group':
                return <AddDestination 
                    ref={childRef}
                    category="group" 
                    editTrip={editingTrip} 
                    onClearEdit={() => setEditingTrip(null)} 
                />;
            case 'private':
                return <AddDestination 
                    ref={childRef}
                    category="private" 
                    editTrip={editingTrip} 
                    onClearEdit={() => setEditingTrip(null)} 
                />;
            case 'bachelorette':
                return <AddBachelorette 
                    ref={childRef}
                    editTrip={editingTrip} 
                    onClearEdit={() => setEditingTrip(null)} 
                />;
            default:
                return <ManageTrips onEdit={handleEditFromList} />;
        }
    };

    const generalItems = [
        { id: 'manage', label: 'Manage Trips', icon: <LayoutDashboard size={20} /> },
    ];

    const tripCategories = [
        { id: 'group', label: 'Group Trips', icon: <Users size={20} /> },
        { id: 'private', label: 'Ready Made Trips', icon: <Lock size={20} /> },
        { id: 'bachelorette', label: 'Bachelorettes', icon: <PartyPopper size={20} /> },
    ];

    return (
        <div className={styles.dashboardWrapper}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <img src={logo} alt="WanderXO" className={styles.logoImage} />
                </div>

                <nav className={styles.sidebarNav}>
                    {generalItems.map((item) => (
                        <button
                            key={item.id}
                            className={`${styles.navItem} ${activeTab === item.id ? styles.navItemActive : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}

                    <div className={styles.navLabel}>Trip Categories</div>

                    {tripCategories.map((item) => (
                        <button
                            key={item.id}
                            className={`${styles.navItem} ${activeTab === item.id ? styles.navItemActive : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    <div className={styles.securityDropdown}>
                        {/* Header */}
                        <div
                            className={styles.securityHeader}
                            onClick={() => setIsSecurityOpen(!isSecurityOpen)}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <ShieldCheck size={16} />
                                <span>Session Security</span>
                            </div>
                            <ChevronDown
                                size={16}
                                className={`${styles.arrow} ${isSecurityOpen ? styles.rotate : ""}`}
                            />
                        </div>

                        {/* Content */}
                        {isSecurityOpen && (
                            <div className={styles.securityContent}>
                                After 120s of inactivity, your work is
                                <span className={styles.highlight}> saved as a draft </span>
                                and you are logged out. You can resume anytime via
                                <strong> Manage Trips</strong>.
                            </div>
                        )}
                    </div>

                    <button className={styles.logoutBtn} onClick={handleLogout}>
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className={styles.mainContent}>
                <header className={styles.topBar}>
                    <div className={styles.welcomeSection}>
                        <h2>Admin Dashboard</h2>
                        <p>Welcome back, manage your journeys effortlessly.</p>
                    </div>

                    <div className={styles.headerRight}>
                        <div className={styles.timeSection}>
                            <div className={styles.dateDisplay}>
                                <CalendarIcon size={14} />
                                <span>{currentTime.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                            </div>
                            <div className={styles.clockDisplay}>
                                <Clock size={14} />
                                <span className={styles.timeText}>
                                    {currentTime.toLocaleTimeString(undefined, { 
                                        hour: '2-digit', 
                                        minute: '2-digit', 
                                        second: '2-digit',
                                        hour12: true 
                                    })}
                                </span>
                            </div>
                        </div>
                        
                        <div className="d-lg-none">
                            <Menu size={24} />
                        </div>
                    </div>
                </header>

                <div className={styles.contentBody}>
                    <div className={styles.contentCard}>
                        {renderContent()}
                    </div>
                </div>

                {/* Powered By Section at the bottom of the page */}
                <div className={styles.poweredByMain}>
                    <div className={styles.poweredByTextContainer}>
                        <span>DESIGN & POWERED BY</span>
                        <a href="https://www.saturnxdigital.com/" target="_blank" rel="noopener noreferrer" className={styles.poweredByTextLink}>
                            SATURNX DIGITAL SOLUTIONS
                        </a>
                    </div>
                    <a href="https://www.saturnxdigital.com/" target="_blank" rel="noopener noreferrer" className={styles.poweredByLogoLink}>
                        <div className={styles.poweredByLogoMain}>
                            <img src={saturnXLogo} alt="SaturnX Digital Solutions" />
                        </div>
                    </a>
                </div>
            </main>

            {/* Inactivity Warning Modal */}
            {isIdle && (
                <div className={styles.warningOverlay}>
                    <div className={styles.warningModal}>
                        <div className={styles.warningIconContainer}>
                            <ShieldAlert size={32} />
                        </div>
                        <h3>Inactivity Warning</h3>
                        <p>Your session is about to expire due to inactivity. For your security, we will automatically save your changes as a draft and log you out.</p>
                        
                        <div className={styles.countdownCircle}>
                            {countdown}s
                        </div>

                        <div className={styles.modalActions}>
                            <button className={styles.stayBtn} onClick={stayLoggedIn}>
                                Stay Logged In
                            </button>
                            <button className={styles.logoutNowBtn} onClick={handleAutoLogout}>
                                Logout Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
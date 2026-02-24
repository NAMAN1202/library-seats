/**
 * Main App Entry
 */

document.addEventListener('DOMContentLoaded', () => {
    // FORCE UPDATE: Clear old data for v7
    if (!localStorage.getItem('library_v8_migration')) {
        console.log('Migrating to v8...');
        ['library_seat_app_state', 'library_v4_migration', 'library_v3_migration'].forEach(k => localStorage.removeItem(k));
        ['library_v5_migration', 'library_v6_migration', 'library_v7_migration', 'library_v8_migration'].forEach(k => localStorage.setItem(k, 'true'));
        window.location.reload();
        return;
    }

    // Register Routes
    if (typeof LoginView !== 'undefined') Router.register('login', LoginView);
    if (typeof AdminView !== 'undefined') Router.register('admin', AdminView);
    if (typeof RegisterView !== 'undefined') Router.register('register', RegisterView);
    if (typeof MapView !== 'undefined') Router.register('map', MapView);
    if (typeof ReservationView !== 'undefined') Router.register('reservation', ReservationView);
    if (typeof ProfileView !== 'undefined') Router.register('profile', ProfileView);

    // Initialize Router
    Router.init();

    // Show/hide nav based on auth state
    if (appState.isAuthenticated) {
        UI.renderSidebar();
    } else {
        // Hide navbars when not authenticated (by ID so we're precise)
        const ds = document.getElementById('desktop-sidebar');
        const mn = document.getElementById('mobile-nav');
        if (ds) ds.classList.add('hidden');
        if (mn) mn.classList.add('hidden');
    }

    // Auth & Navigation Guard
    const user = Data.getUser();
    const currentHash = window.location.hash.replace('#', '');

    if (!appState.isAuthenticated) {
        // Allow login and register pages without auth
        if (currentHash !== 'register') {
            Router.navigate('login');
        }
    } else if (user.role === 'admin' && currentHash !== 'admin') {
        Router.navigate('admin');
    } else if (!currentHash || currentHash === 'login' || currentHash === 'register') {
        Router.navigate('map');
    }

    // Close modal when clicking backdrop
    document.getElementById('modal-container').addEventListener('click', (e) => {
        if (e.target.id === 'modal-container') {
            UI.closeModal();
        }
    });
});

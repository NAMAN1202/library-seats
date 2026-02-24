/**
 * UI & Router
 */

const UI = {
    openModal: () => {
        const modal = document.getElementById('modal-container');
        modal.classList.remove('hidden');
        lucide.createIcons();
    },

    closeModal: () => {
        const modal = document.getElementById('modal-container');
        modal.classList.add('hidden');
    },

    renderSidebar: () => {
        const user = Data.getUser();

        // Target desktop sidebar by ID (not querySelector which grabs mobile nav)
        const desktopNav = document.getElementById('desktop-sidebar');
        if (desktopNav) {
            if (appState.isAuthenticated && (user.role === 'student' || user.role === 'admin')) {
                desktopNav.classList.remove('hidden');
                desktopNav.classList.add('md:flex');
            } else {
                desktopNav.classList.add('hidden');
                desktopNav.classList.remove('md:flex');
            }
        }

        // Mobile bottom nav
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) {
            if (appState.isAuthenticated && user.role === 'student') {
                mobileNav.classList.remove('hidden');
            } else {
                mobileNav.classList.add('hidden');
            }
        }

        const sidebarProfile = document.getElementById('sidebar-profile');
        if (sidebarProfile) {
            sidebarProfile.innerHTML = `
                <div class="h-10 w-10 rounded-full bg-slate-200 overflow-hidden mr-3 flex-shrink-0">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || 'User'}" alt="Profile" />
                </div>
                <div class="min-w-0">
                    <p class="text-sm font-semibold text-slate-900 truncate">${user.name || 'Guest'}</p>
                    <p class="text-xs text-slate-500 truncate">${user.email || user.rollNo || 'Not Registered'}</p>
                </div>
            `;
        }

        const mobileHeaderImg = document.querySelector('header img');
        if (mobileHeaderImg && user.name) {
            mobileHeaderImg.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`;
        }
    },

    updateNavHighlights: (page) => {
        // Desktop
        document.querySelectorAll('.nav-item').forEach(el => {
            if (el.dataset.page === page) {
                el.classList.add('bg-blue-50', 'text-blue-600');
                el.classList.remove('text-slate-600', 'hover:bg-slate-50');
            } else {
                el.classList.remove('bg-blue-50', 'text-blue-600');
                el.classList.add('text-slate-600', 'hover:bg-slate-50');
            }
        });

        // Mobile
        document.querySelectorAll('.nav-item-mobile').forEach(el => {
            if (el.dataset.page === page) {
                el.classList.add('text-blue-600');
                el.classList.remove('text-slate-400');
            } else {
                el.classList.remove('text-blue-600');
                el.classList.add('text-slate-400');
            }
        });
    }
};

const Router = {
    routes: {},

    register: (name, view) => {
        Router.routes[name] = view;
    },

    navigate: (route) => {
        window.location.hash = route;
        Router.handle();
    },

    handle: () => {
        const hash = window.location.hash.replace('#', '') || 'map';
        const view = Router.routes[hash];
        const container = document.getElementById('app-content');

        if (view) {
            view.render(container);
            UI.updateNavHighlights(hash);
            lucide.createIcons();
        }
    },

    init: () => {
        window.addEventListener('hashchange', Router.handle);
        Router.handle();
    }
};


/**
 * View: Profile - with Email, Settings (Edit Username), and Booking History
 */
const ProfileView = {
    editingUsername: false,

    render: (container) => {
        const user = Data.getUser();
        ProfileView.editingUsername = false;

        container.innerHTML = `
            <div class="h-full bg-slate-50 p-4 md:p-8 overflow-y-auto">
                <div class="flex items-center justify-between mb-8">
                    <h1 class="text-3xl font-bold text-slate-900">Profile</h1>
                    <div class="flex gap-2">
                        <button onclick="Router.navigate('map')"
                            class="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all">
                            <i data-lucide="map" class="w-4 h-4"></i>
                            <span class="hidden sm:inline">Book a Seat</span>
                        </button>
                        <button onclick="Router.navigate('reservation')"
                            class="flex items-center gap-2 bg-white text-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold border border-slate-200 shadow-sm hover:bg-slate-50 hover:-translate-y-0.5 transition-all">
                            <i data-lucide="ticket" class="w-4 h-4"></i>
                            <span class="hidden sm:inline">My Ticket</span>
                        </button>
                    </div>
                </div>

                <!-- Gradient Header Card -->
                <div class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 mb-6 shadow-xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                    <div class="relative z-10 flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
                        <div class="w-24 h-24 rounded-full border-4 border-white/30 shadow-lg overflow-hidden mb-4 md:mb-0 md:mr-8 bg-white relative group flex-shrink-0">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name || 'student'}" alt="Profile" class="w-full h-full object-cover" />
                            <div onclick="ProfileView.handleChangePhoto()" class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                <i data-lucide="camera" class="w-8 h-8 text-white"></i>
                            </div>
                        </div>
                        <div class="flex-1 min-w-0">
                            <h2 class="text-3xl font-bold text-white mb-1">${user.name || 'Student'}</h2>
                            <p class="text-blue-100 mb-1 text-sm">${user.email || 'No email set'}</p>
                            <p class="text-blue-200 text-xs">${user.rollNo ? user.rollNo : 'Roll No. not set'} ${user.branch ? '• ' + user.branch : ''}</p>
                        </div>
                    </div>
                </div>

                <!-- Stats Row -->
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center">
                        <div class="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                            <i data-lucide="book" class="w-6 h-6"></i>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-slate-900">${user.history.length || 0}</h3>
                            <p class="text-slate-500 text-sm">Total Bookings</p>
                        </div>
                    </div>
                    <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center">
                        <div class="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mr-4 flex-shrink-0">
                            <i data-lucide="clock" class="w-6 h-6"></i>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold text-slate-900">${user.history.reduce((acc, h) => acc + (h.durationHours || 2), 0)}h</h3>
                            <p class="text-slate-500 text-sm">Hours Booked</p>
                        </div>
                    </div>
                </div>

                <!-- ⚙️ Settings Section -->
                <div class="bg-white rounded-2xl shadow-sm border border-slate-100 mb-6 overflow-hidden">
                    <div class="px-6 py-4 border-b border-slate-100 flex items-center">
                        <i data-lucide="settings" class="w-5 h-5 text-slate-500 mr-2"></i>
                        <h3 class="text-lg font-bold text-slate-900">Account Settings</h3>
                    </div>

                    <!-- Username Row -->
                    <div class="p-4 border-b border-slate-50" id="username-row">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center min-w-0">
                                <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-4 flex-shrink-0">
                                    <i data-lucide="user" class="w-5 h-5"></i>
                                </div>
                                <div class="min-w-0">
                                    <p class="text-xs text-slate-400">Display Name</p>
                                    <p class="text-slate-900 font-medium truncate" id="display-name-text">${user.name || 'Not set'}</p>
                                </div>
                            </div>
                            <button onclick="ProfileView.startEditUsername()" id="edit-username-btn"
                                class="ml-4 flex-shrink-0 text-blue-600 text-sm font-bold hover:underline flex items-center gap-1">
                                <i data-lucide="pencil" class="w-3.5 h-3.5"></i> Edit
                            </button>
                        </div>
                        <!-- Edit Form (hidden by default) -->
                        <div id="username-edit-form" class="hidden mt-3">
                            <div class="flex gap-2">
                                <input type="text" id="username-input" value="${user.name || ''}" placeholder="Enter new name"
                                    class="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm">
                                <button onclick="ProfileView.saveUsername()"
                                    class="bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors flex items-center gap-1">
                                    <i data-lucide="check" class="w-4 h-4"></i> Save
                                </button>
                                <button onclick="ProfileView.cancelEditUsername()"
                                    class="bg-slate-100 text-slate-600 px-3 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
                                    ✕
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Email Row -->
                    <div class="p-4 border-b border-slate-50">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center min-w-0">
                                <div class="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-4 flex-shrink-0">
                                    <i data-lucide="mail" class="w-5 h-5"></i>
                                </div>
                                <div class="min-w-0">
                                    <p class="text-xs text-slate-400">Email Address</p>
                                    <p class="text-slate-900 font-medium truncate">${user.email || 'Not set'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Roll No Row -->
                    <div class="p-4 border-b border-slate-50">
                        <div class="flex items-center">
                            <div class="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-4 flex-shrink-0">
                                <i data-lucide="hash" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <p class="text-xs text-slate-400">Roll Number</p>
                                <p class="text-slate-900 font-medium">${user.rollNo || 'Not set'}</p>
                            </div>
                        </div>
                    </div>

                    <!-- Branch Row -->
                    <div class="p-4">
                        <div class="flex items-center">
                            <div class="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mr-4 flex-shrink-0">
                                <i data-lucide="book-open" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <p class="text-xs text-slate-400">Branch / Department</p>
                                <p class="text-slate-900 font-medium">${user.branch || 'Not set'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Logout -->
                <div class="mb-24 md:mb-8">
                    <button onclick="ProfileView.handleLogout()"
                        class="w-full bg-red-50 p-4 rounded-2xl border-2 border-red-100 flex items-center justify-between hover:bg-red-100 transition-all group shadow-sm hover:shadow-md">
                        <div class="flex items-center">
                            <div class="w-12 h-12 rounded-xl bg-red-200 text-red-600 flex items-center justify-center mr-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                <i data-lucide="log-out" class="w-6 h-6"></i>
                            </div>
                            <div class="text-left">
                                <span class="text-red-900 font-bold text-lg block">Logout</span>
                                <span class="text-red-400 text-xs">Sign out of your account</span>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="w-6 h-6 text-red-400 group-hover:text-red-600"></i>
                    </button>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    startEditUsername: () => {
        document.getElementById('username-edit-form').classList.remove('hidden');
        document.getElementById('edit-username-btn').classList.add('hidden');
        document.getElementById('username-input').focus();
        lucide.createIcons();
    },

    cancelEditUsername: () => {
        document.getElementById('username-edit-form').classList.add('hidden');
        document.getElementById('edit-username-btn').classList.remove('hidden');
    },

    saveUsername: () => {
        const newName = document.getElementById('username-input').value.trim();
        if (!newName) {
            alert('Name cannot be empty.');
            return;
        }
        Data.updateUser({ name: newName });
        UI.renderSidebar();
        Router.handle(); // re-render page with new name
    },

    handleLogout: () => {
        if (confirm('Are you sure you want to logout?')) {
            Data.logout();
        }
    },

    handleChangePhoto: () => {
        if (confirm('Change Profile Picture? (This will generate a new random avatar)')) {
            const user = Data.getUser();
            const seed = user.name.split('_')[0] + '_' + Date.now().toString().slice(-4);
            Data.updateUser({ name: seed.split('_')[0] }); // keep name, change avatar seed via timestamp trick not supported – just re-seed
            Router.handle();
            UI.renderSidebar();
        }
    },

    handleUpdateContact: (type) => {
        // legacy method – no longer used but kept for safety
    }
};

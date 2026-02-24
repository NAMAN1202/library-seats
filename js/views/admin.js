/**
 * View: Admin Dashboard with Problem Reporting
 */
const AdminView = {
    render: (container) => {
        const seats = Data.getSeats('Ground Floor', 'Today');
        const totalSeats = 256; // 64 per floor × 4 floors
        const occupied = seats.filter(s => s.status === 'occupied').length * 4;
        const utilization = Math.round((occupied / totalSeats) * 100);

        // Get reported problems from localStorage
        const problems = JSON.parse(localStorage.getItem('library_admin_problems') || '[]');

        container.innerHTML = `
             <div class="h-full bg-slate-950 p-4 md:p-8 overflow-y-auto text-white">
                <div class="flex justify-between items-center mb-8">
                    <div>
                        <h1 class="text-3xl font-bold text-white">Admin Dashboard</h1>
                        <p class="text-slate-400 mt-1">Library Overview & Analytics</p>
                    </div>
                    <button onclick="Data.logout()" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-bold transition-colors">
                        Logout
                    </button>
                </div>

                <!-- Stats Grid -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div class="bg-indigo-900/30 border border-indigo-500/30 p-6 rounded-3xl">
                        <div class="flex justify-between items-start mb-4">
                            <div class="p-3 bg-indigo-500/20 rounded-2xl text-indigo-400">
                                <i data-lucide="bar-chart-3" class="w-6 h-6"></i>
                            </div>
                            <span class="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-full">+12%</span>
                        </div>
                        <h2 class="text-4xl font-bold mb-1">${utilization}%</h2>
                        <p class="text-slate-400 text-sm">Current Utilization</p>
                    </div>

                    <div class="bg-blue-900/30 border border-blue-500/30 p-6 rounded-3xl">
                        <div class="flex justify-between items-start mb-4">
                            <div class="p-3 bg-blue-500/20 rounded-2xl text-blue-400">
                                <i data-lucide="users" class="w-6 h-6"></i>
                            </div>
                        </div>
                        <h2 class="text-4xl font-bold mb-1">482</h2>
                        <p class="text-slate-400 text-sm">Daily Visitors</p>
                    </div>

                     <div class="bg-purple-900/30 border border-purple-500/30 p-6 rounded-3xl">
                        <div class="flex justify-between items-start mb-4">
                            <div class="p-3 bg-purple-500/20 rounded-2xl text-purple-400">
                                <i data-lucide="alert-circle" class="w-6 h-6"></i>
                            </div>
                             <span class="text-xs font-bold bg-red-500/20 text-red-400 px-2 py-1 rounded-full">${problems.length} Active</span>
                        </div>
                        <h2 class="text-4xl font-bold mb-1">${problems.length}</h2>
                        <p class="text-slate-400 text-sm">Reported Problems</p>
                    </div>

                    <div class="bg-emerald-900/30 border border-emerald-500/30 p-6 rounded-3xl">
                        <div class="flex justify-between items-start mb-4">
                            <div class="p-3 bg-emerald-500/20 rounded-2xl text-emerald-400">
                                <i data-lucide="armchair" class="w-6 h-6"></i>
                            </div>
                        </div>
                        <h2 class="text-4xl font-bold mb-1">256</h2>
                        <p class="text-slate-400 text-sm">Total Seats (4 Floors)</p>
                    </div>
                </div>

                <!-- Add Problem + Problem List -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    
                    <!-- Report Problem Form -->
                    <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                        <h3 class="text-xl font-bold mb-6 flex items-center">
                            <i data-lucide="plus-circle" class="w-5 h-5 mr-2 text-red-400"></i>
                            Report a Problem
                        </h3>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm text-slate-400 mb-2">Problem Type</label>
                                <select id="admin-problem-type" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500">
                                    <option value="socket">🔌 Broken Power Socket</option>
                                    <option value="light">💡 Light Not Working</option>
                                    <option value="chair">🪑 Broken Chair/Desk</option>
                                    <option value="noise">🔊 Noise Complaint</option>
                                    <option value="ac">❄️ AC Issue</option>
                                    <option value="wifi">📶 WiFi Problem</option>
                                    <option value="other">📋 Other</option>
                                </select>
                            </div>
                            
                            <div>
                                <label class="block text-sm text-slate-400 mb-2">Floor</label>
                                <select id="admin-problem-floor" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500">
                                    <option value="Ground Floor">Ground Floor</option>
                                    <option value="Floor 1">Floor 1</option>
                                    <option value="Floor 2">Floor 2</option>
                                    <option value="Floor 3">Floor 3</option>
                                </select>
                            </div>

                            <div>
                                <label class="block text-sm text-slate-400 mb-2">Seat Number (optional)</label>
                                <input id="admin-problem-seat" type="text" placeholder="e.g. A3, B5" class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500 placeholder-slate-600">
                            </div>

                            <div>
                                <label class="block text-sm text-slate-400 mb-2">Description</label>
                                <textarea id="admin-problem-desc" rows="3" placeholder="Describe the problem..." class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500 placeholder-slate-600 resize-none"></textarea>
                            </div>

                            <button onclick="AdminView.addProblem()" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center">
                                <i data-lucide="alert-triangle" class="w-4 h-4 mr-2"></i>
                                Submit Problem Report
                            </button>
                        </div>
                    </div>

                    <!-- Active Problems List -->
                    <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                         <h3 class="text-xl font-bold mb-6 flex items-center">
                            <i data-lucide="list" class="w-5 h-5 mr-2 text-yellow-400"></i>
                            Active Problems (${problems.length})
                         </h3>
                         <div class="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                            ${problems.length === 0 ? `
                                <div class="text-center py-12 text-slate-500">
                                    <i data-lucide="check-circle" class="w-12 h-12 mx-auto mb-3 text-green-500/50"></i>
                                    <p class="font-medium">No problems reported</p>
                                    <p class="text-sm mt-1">Everything looks good! 👍</p>
                                </div>
                            ` : problems.map((p, i) => `
                                <div class="p-4 ${AdminView.getProblemColor(p.type)} rounded-2xl flex items-start justify-between">
                                    <div class="flex items-start">
                                        <span class="text-xl mr-3 mt-0.5">${AdminView.getProblemIcon(p.type)}</span>
                                        <div>
                                            <h4 class="font-bold text-sm">${p.label}</h4>
                                            <p class="text-xs text-slate-400 mt-1">${p.floor}${p.seat ? ' • Seat ' + p.seat : ''}</p>
                                            ${p.desc ? '<p class="text-xs text-slate-500 mt-1">' + p.desc + '</p>' : ''}
                                            <p class="text-xs text-slate-600 mt-1">${p.time}</p>
                                        </div>
                                    </div>
                                    <button onclick="AdminView.removeProblem(${i})" class="p-1.5 bg-slate-700/50 rounded-lg hover:bg-red-500/30 transition-colors flex-shrink-0 ml-2" title="Resolve">
                                        <i data-lucide="check" class="w-4 h-4 text-green-400"></i>
                                    </button>
                                </div>
                            `).join('')}
                         </div>
                    </div>
                </div>

                <!-- Zone Status -->
                <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-8">
                    <h3 class="text-xl font-bold mb-6">Zone Status</h3>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                        ${['Ground Floor', 'Floor 1', 'Floor 2', 'Floor 3'].map((floor, i) => {
            const floorSeats = Data.getSeats(floor, 'Today');
            const occCount = floorSeats.filter(s => s.status === 'occupied').length;
            const pct = Math.round((occCount / 64) * 100);
            const color = pct > 70 ? 'red' : pct > 40 ? 'yellow' : 'green';
            return '<div class="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl">' +
                '<div class="flex items-center">' +
                '<div class="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center mr-4 text-sm font-bold">' + (i === 0 ? 'GF' : i) + '</div>' +
                '<div>' +
                '<h4 class="font-bold text-sm">' + floor + '</h4>' +
                '<div class="w-24 h-2 bg-slate-700 rounded-full mt-2 overflow-hidden">' +
                '<div class="h-full bg-' + color + '-500" style="width:' + pct + '%"></div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<span class="text-' + color + '-400 font-bold text-sm">' + pct + '%</span>' +
                '</div>';
        }).join('')}
                    </div>
                </div>

                <!-- Student Registry -->
                <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-xl font-bold flex items-center gap-2">
                            <i data-lucide="users" class="w-5 h-5 text-blue-400"></i>
                            Student Registry
                            <span class="text-sm font-normal text-slate-400 ml-2" id="student-count-badge"></span>
                        </h3>
                        <div class="relative">
                            <i data-lucide="search" class="absolute left-3 top-2.5 w-4 h-4 text-slate-500"></i>
                            <input id="student-search" type="text" placeholder="Search name / roll / branch..."
                                oninput="AdminView.filterStudents(this.value)"
                                class="bg-slate-800 border border-slate-700 rounded-xl py-2 pl-9 pr-4 text-white text-sm outline-none focus:border-blue-500 w-64 placeholder-slate-600">
                        </div>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-sm" id="students-table">
                            <thead>
                                <tr class="text-slate-500 text-xs uppercase tracking-wider border-b border-slate-800">
                                    <th class="text-left py-3 px-4">#</th>
                                    <th class="text-left py-3 px-4">Name</th>
                                    <th class="text-left py-3 px-4">Roll No.</th>
                                    <th class="text-left py-3 px-4">Branch</th>
                                    <th class="text-left py-3 px-4">Email</th>
                                    <th class="text-left py-3 px-4">Status</th>
                                </tr>
                            </thead>
                            <tbody id="students-tbody">
                            </tbody>
                        </table>
                        <div id="no-students" class="hidden text-center py-12 text-slate-500">
                            <i data-lucide="user-x" class="w-10 h-10 mx-auto mb-3 text-slate-600"></i>
                            <p class="font-medium">No students registered yet</p>
                        </div>
                    </div>
                </div>

             </div>
        `;
        lucide.createIcons();
        AdminView.renderStudentTable(Data.getAllStudents());
    },

    renderStudentTable: (students) => {
        const tbody = document.getElementById('students-tbody');
        const noEl = document.getElementById('no-students');
        const badge = document.getElementById('student-count-badge');
        if (!tbody) return;

        if (badge) badge.textContent = `(${students.length} registered)`;

        if (students.length === 0) {
            tbody.innerHTML = '';
            if (noEl) noEl.classList.remove('hidden');
            return;
        }
        if (noEl) noEl.classList.add('hidden');

        // Check which students have active bookings
        const reservation = appState ? appState.currentReservation : null;

        tbody.innerHTML = students.map((s, i) => {
            const hasBooking = reservation && appState.user && appState.user.rollNo === s.rollNo;
            const [local, domain] = s.email ? s.email.split('@') : ['?', '?'];
            const maskedEmail = local.slice(0, 2) + '***@' + domain;
            return `
                <tr class="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td class="py-3 px-4 text-slate-500">${i + 1}</td>
                    <td class="py-3 px-4 font-semibold text-white">${s.name || '—'}</td>
                    <td class="py-3 px-4 font-mono text-blue-400">${s.rollNo || '—'}</td>
                    <td class="py-3 px-4 text-slate-300">${s.branch || '—'}</td>
                    <td class="py-3 px-4 font-mono text-slate-400 text-xs">${maskedEmail}</td>
                    <td class="py-3 px-4">
                        ${hasBooking
                    ? '<span class="inline-flex items-center gap-1 px-2 py-1 text-xs font-bold bg-green-500/20 text-green-400 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>Active Booking</span>'
                    : '<span class="inline-flex items-center gap-1 px-2 py-1 text-xs font-bold bg-slate-700 text-slate-400 rounded-full">No Booking</span>'
                }
                    </td>
                </tr>
            `;
        }).join('');
    },

    filterStudents: (query) => {
        const all = Data.getAllStudents();
        const q = query.toLowerCase();
        const filtered = q
            ? all.filter(s =>
                (s.name && s.name.toLowerCase().includes(q)) ||
                (s.rollNo && s.rollNo.toLowerCase().includes(q)) ||
                (s.branch && s.branch.toLowerCase().includes(q))
            )
            : all;
        AdminView.renderStudentTable(filtered);
    },

    getProblemIcon: (type) => {
        const icons = { socket: '🔌', light: '💡', chair: '🪑', noise: '🔊', ac: '❄️', wifi: '📶', other: '📋' };
        return icons[type] || '📋';
    },

    getProblemColor: (type) => {
        const colors = {
            socket: 'bg-yellow-500/10 border border-yellow-500/20',
            light: 'bg-amber-500/10 border border-amber-500/20',
            chair: 'bg-orange-500/10 border border-orange-500/20',
            noise: 'bg-red-500/10 border border-red-500/20',
            ac: 'bg-cyan-500/10 border border-cyan-500/20',
            wifi: 'bg-blue-500/10 border border-blue-500/20',
            other: 'bg-slate-500/10 border border-slate-500/20'
        };
        return colors[type] || colors.other;
    },

    addProblem: () => {
        const type = document.getElementById('admin-problem-type').value;
        const floor = document.getElementById('admin-problem-floor').value;
        const seat = document.getElementById('admin-problem-seat').value.trim();
        const desc = document.getElementById('admin-problem-desc').value.trim();

        const labels = { socket: 'Broken Power Socket', light: 'Light Not Working', chair: 'Broken Chair/Desk', noise: 'Noise Complaint', ac: 'AC Issue', wifi: 'WiFi Problem', other: 'Other Issue' };

        const problems = JSON.parse(localStorage.getItem('library_admin_problems') || '[]');
        problems.unshift({ type, label: labels[type] || 'Issue', floor, seat, desc, time: new Date().toLocaleString() });
        localStorage.setItem('library_admin_problems', JSON.stringify(problems));

        const container = document.getElementById('app-content');
        if (container) AdminView.render(container);
    },

    removeProblem: (index) => {
        if (confirm('Mark this problem as resolved?')) {
            const problems = JSON.parse(localStorage.getItem('library_admin_problems') || '[]');
            problems.splice(index, 1);
            localStorage.setItem('library_admin_problems', JSON.stringify(problems));
            const container = document.getElementById('app-content');
            if (container) AdminView.render(container);
        }
    }
};

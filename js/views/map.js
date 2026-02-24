/**
 * View: Map — Blueprint Library Layout
 */
const MapView = {
    selectedDate: new Date().toISOString().split('T')[0],
    selectedTime: (() => {
        const now = new Date();
        const mins = now.getMinutes() < 30 ? '00' : '30';
        const hrs = String(now.getHours()).padStart(2, '0');
        return `${hrs}:${mins}`;
    })(),
    currentFloor: 'Ground Floor',
    _bookingDuration: 2,

    // Generate <option> tags for time slots 07:00 – 22:00 in 30-min steps
    _generateTimeSlots: (selected) => {
        const slots = [];
        for (let h = 7; h <= 22; h++) {
            for (let m of [0, 30]) {
                if (h === 22 && m === 30) break;
                const hh = String(h).padStart(2, '0');
                const mm = String(m).padStart(2, '0');
                const val = `${hh}:${mm}`;
                const sel = val === selected ? 'selected' : '';
                const d = new Date(); d.setHours(h, m, 0);
                const label = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                slots.push(`<option value="${val}" ${sel}>${label}</option>`);
            }
        }
        return slots.join('');
    },

    // Compute end time string from a "HH:MM" start + hours offset
    _addHours: (timeStr, hrs) => {
        const [h, m] = timeStr.split(':').map(Number);
        const d = new Date(); d.setHours(h + hrs, m, 0, 0);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    },

    render: (container) => {
        const seats = Data.getSeats(MapView.currentFloor, MapView.selectedDate);
        const availableCount = seats.filter(s => s.status === 'available').length;
        const occupiedCount = seats.filter(s => s.status !== 'available').length;
        const user = Data.getUser();

        container.innerHTML = `
            <div class="h-full bg-slate-50 p-4 md:p-6 overflow-y-auto">

                <!-- Top Bar -->
                <div class="flex justify-between items-center mb-6">
                    <div>
                        <h1 class="text-2xl md:text-3xl font-bold text-slate-900">Seat Map</h1>
                        <p class="text-slate-500 text-sm mt-1">Blueprint view · ${MapView.currentFloor}</p>
                    </div>
                    <button onclick="Router.navigate('profile')" class="flex items-center bg-white rounded-2xl px-4 py-2 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                        <div class="w-9 h-9 rounded-full overflow-hidden mr-3 border-2 border-blue-200">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}" alt="Profile" class="w-full h-full object-cover" />
                        </div>
                        <div class="text-left hidden sm:block">
                            <p class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">${user.name || 'Student'}</p>
                            <p class="text-xs text-slate-400">${user.branch || 'Library'}</p>
                        </div>
                    </button>
                </div>

                <!-- Stats Row -->
                <div class="grid grid-cols-3 gap-3 mb-6">
                    <div class="bg-green-50 rounded-2xl p-3 md:p-4 flex items-center border border-green-100">
                        <div class="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white mr-3 shadow-lg shadow-green-200 flex-shrink-0">
                            <i data-lucide="armchair" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">${availableCount}</h2>
                            <p class="text-xs text-green-700 font-medium">Available</p>
                        </div>
                    </div>
                    <div class="bg-red-50 rounded-2xl p-3 md:p-4 flex items-center border border-red-100">
                        <div class="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center text-white mr-3 shadow-lg shadow-red-200 flex-shrink-0">
                            <i data-lucide="users" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-slate-900">${occupiedCount}</h2>
                            <p class="text-xs text-red-700 font-medium">Taken</p>
                        </div>
                    </div>
                    <div class="bg-blue-50 rounded-2xl p-3 md:p-4 flex items-center border border-blue-100">
                        <div class="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white mr-3 shadow-lg shadow-blue-200 flex-shrink-0">
                            <i data-lucide="clock" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h2 class="text-sm font-bold text-slate-900">${MapView.selectedTime}</h2>
                            <p class="text-xs text-blue-700 font-medium">Start Time</p>
                        </div>
                    </div>
                </div>

                <!-- Filters: Floor + Start Time -->
                <div class="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-slate-100 mb-6 space-y-4">
                    <!-- Floor -->
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Floor</label>
                        <div class="flex bg-slate-100 rounded-xl p-1 gap-1">
                            ${['Ground Floor', 'Floor 1', 'Floor 2', 'Floor 3'].map((f, i) => `
                                <button onclick="MapView.setFloor('${f}')"
                                    class="flex-1 py-2 rounded-lg text-xs font-bold transition-all ${MapView.currentFloor === f ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:bg-white'}">
                                    ${i === 0 ? 'GF' : 'F' + i}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <!-- Start Time -->
                    <div>
                        <label class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Start Time</label>
                        <div class="flex items-center gap-3">
                            <div class="relative flex-1">
                                <i data-lucide="clock" class="absolute left-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none"></i>
                                <select onchange="MapView.setTime(this.value)"
                                    class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-slate-900 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer">
                                    ${MapView._generateTimeSlots(MapView.selectedTime)}
                                </select>
                                <i data-lucide="chevron-down" class="absolute right-3 top-2.5 w-4 h-4 text-slate-400 pointer-events-none"></i>
                            </div>
                            <div id="time-display-pill" class="flex-shrink-0 bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5 text-blue-700 font-bold text-sm whitespace-nowrap">
                                ${MapView.selectedTime}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Seat Grid -->
                <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                    <!-- Header with Legend -->
                    <div class="bg-slate-50 px-5 py-3 flex items-center justify-between border-b border-slate-200">
                        <div class="flex items-center gap-2">
                            <i data-lucide="layout-grid" class="w-4 h-4 text-blue-500"></i>
                            <span class="text-slate-800 text-sm font-bold">${MapView.currentFloor} — Seat Layout</span>
                        </div>
                        <div class="flex items-center gap-4 text-xs font-semibold">
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-emerald-500 inline-block"></span><span class="text-slate-500">Available</span></span>
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-red-400 inline-block"></span><span class="text-slate-500">Occupied</span></span>
                            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-blue-500 inline-block"></span><span class="text-slate-500">Your Seat</span></span>
                        </div>
                    </div>

                    <!-- Grid Body -->
                    <div class="bg-white p-4 md:p-6 overflow-x-auto">
                        <div style="min-width:480px;">

                            <!-- Column Numbers -->
                            <div class="flex mb-2">
                                <div class="w-8 flex-shrink-0"></div>
                                <div class="w-3 flex-shrink-0"></div><!-- row label gap -->
                                ${[1, 2, 3, 4].map(c => `<div class="flex-1 text-center text-xs font-bold text-slate-400">${c}</div>`).join('')}
                                <div class="w-5 flex-shrink-0"></div><!-- aisle -->
                                ${[5, 6, 7, 8].map(c => `<div class="flex-1 text-center text-xs font-bold text-slate-400">${c}</div>`).join('')}
                            </div>

                            ${['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((rowLabel, rowIdx) => {
            const rowSeats = seats.filter(s => s.id.startsWith(rowLabel));
            // Zone label: A-D = Quiet, E-H = Collab
            const zoneLabel = rowIdx === 0 ? '📚 QUIET ZONE' : rowIdx === 4 ? '🤝 COLLAB ZONE' : '';
            const zoneDivider = (rowIdx === 0 || rowIdx === 4) ? `
                                    <div class="flex items-center gap-2 mb-2 mt-${rowIdx === 4 ? '4' : '0'}">
                                        <div class="h-px flex-1 bg-slate-200"></div>
                                        <span class="text-xs font-bold text-slate-400 tracking-widest uppercase">${zoneLabel}</span>
                                        <div class="h-px flex-1 bg-slate-200"></div>
                                    </div>
                                ` : '';
            const left = rowSeats.slice(0, 4);
            const right = rowSeats.slice(4, 8);
            return `
                                    ${zoneDivider}
                                    <div class="flex items-center mb-2">
                                        <div class="w-8 flex-shrink-0 text-center text-xs font-bold text-slate-400">${rowLabel}</div>
                                        <div class="w-3 flex-shrink-0"></div>
                                        ${left.map(seat => MapView.renderBlueprintSeat(seat)).join('')}
                                        <!-- Aisle Gap -->
                                        <div class="w-5 flex-shrink-0 flex items-center justify-center">
                                            <div class="h-full w-px bg-slate-200"></div>
                                        </div>
                                        ${right.map(seat => MapView.renderBlueprintSeat(seat)).join('')}
                                    </div>
                                `;
        }).join('')}

                            <!-- Bottom aisle label -->
                            <div class="flex items-center gap-2 mt-3">
                                <div class="h-px flex-1 bg-slate-200"></div>
                                <span class="text-xs text-slate-400 font-medium tracking-wider">← MAIN AISLE →</span>
                                <div class="h-px flex-1 bg-slate-200"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Mobile bottom spacer -->
                <div class="h-24 md:h-6"></div>
            </div>
        `;
    },

    renderBlueprintSeat: (seat) => {
        const isBooked = seat.status === 'booked';
        const isAvail = seat.status === 'available';

        if (isBooked) {
            return `<button class="flex-1 m-0.5 rounded-lg py-3 text-xs font-bold bg-blue-500 text-white ring-2 ring-blue-300 ring-offset-1 ring-offset-white shadow-md shadow-blue-100 cursor-default" title="Seat ${seat.id} — Your Booking">${seat.id}</button>`;
        }
        if (isAvail) {
            return `<button onclick="MapView.openSeatDetail('${seat.id}')" class="flex-1 m-0.5 rounded-lg py-3 text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all cursor-pointer" title="Seat ${seat.id} — Available">${seat.id}</button>`;
        }
        // occupied
        return `<button class="flex-1 m-0.5 rounded-lg py-3 text-xs font-bold bg-red-50 text-red-400 border border-red-200 cursor-not-allowed" disabled title="Seat ${seat.id} — Occupied">${seat.id}</button>`;
    },

    setFloor: (floor) => {
        MapView.currentFloor = floor;
        Router.handle();
    },

    setDate: (date) => {
        MapView.selectedDate = date;
        Router.handle();
    },

    setTime: (time) => {
        MapView.selectedTime = time;
        const pill = document.getElementById('time-display-pill');
        if (pill) pill.textContent = time;
        // Also update end-time in open modal if any
        const endEl = document.getElementById('end-time-display');
        if (endEl) endEl.textContent = MapView._addHours(time, MapView._bookingDuration);
    },

    openSeatDetail: (seatId) => {
        if (!appState || !appState.isAuthenticated) {
            alert('Please log in first to book a seat.');
            Router.navigate('login');
            return;
        }

        const seats = Data.getSeats(MapView.currentFloor, MapView.selectedDate);
        const seat = seats.find(s => s.id === seatId);
        if (!seat) return;

        MapView._bookingDuration = 2;
        const startTime = MapView.selectedTime;
        const endTime = MapView._addHours(startTime, 2);

        const modal = document.getElementById('modal-container');
        modal.innerHTML = `
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
                <!-- Modal Blueprint Header -->
                <div class="bg-slate-800 px-6 py-4 flex justify-between items-center">
                    <div>
                        <h2 class="text-xl font-bold text-white">Seat ${seat.id}</h2>
                        <p class="text-slate-400 text-xs mt-0.5">${MapView.currentFloor}</p>
                    </div>
                    <button onclick="UI.closeModal()" class="p-2 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors">
                        <i data-lucide="x" class="w-4 h-4 text-slate-300"></i>
                    </button>
                </div>

                <div class="p-6">
                    <!-- Available Badge -->
                    <div class="flex justify-center mb-4">
                        <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-green-100 text-green-700">
                            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Available
                        </span>
                    </div>

                    <!-- Booking Details -->
                    <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-5 space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-slate-500">Date</span>
                            <span class="font-bold text-slate-900">${MapView.selectedDate}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-slate-500">Start Time</span>
                            <span class="font-bold text-slate-900">${startTime}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-slate-500">Floor</span>
                            <span class="font-bold text-slate-900">${MapView.currentFloor}</span>
                        </div>
                    </div>

                    <!-- Duration Picker -->
                    <div class="mb-5">
                        <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Booking Duration</p>
                        <div class="grid grid-cols-4 gap-2 mb-3" id="duration-presets">
                            ${[1, 2, 3, 4].map(h => `
                                <button onclick="MapView.setDuration(${h})" id="dur-btn-${h}"
                                    class="py-2.5 rounded-xl text-sm font-bold transition-all border-2 ${h === 2 ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300'}">
                                    ${h}h
                                </button>
                            `).join('')}
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="relative flex-1">
                                <i data-lucide="clock-3" class="absolute left-3 top-2.5 w-4 h-4 text-slate-400"></i>
                                <input type="number" id="custom-duration" min="1" max="12" placeholder="Custom hours"
                                    oninput="MapView.setDuration(this.value)"
                                    class="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                            </div>
                            <span class="text-slate-400 text-sm">hrs</span>
                        </div>

                        <!-- End Time Display — computed from selectedTime + duration -->
                        <div class="mt-3 bg-blue-50 rounded-xl px-4 py-3 flex items-center justify-between border border-blue-100">
                            <span class="text-blue-700 text-sm font-medium flex items-center gap-1.5">
                                <i data-lucide="flag" class="w-3.5 h-3.5"></i> Ends at
                            </span>
                            <span class="text-blue-900 font-bold text-sm" id="end-time-display">${endTime}</span>
                        </div>
                    </div>

                    <!-- Confirm -->
                    <button onclick="MapView.confirmBooking('${seat.id}')"
                        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2">
                        <i data-lucide="check-circle" class="w-5 h-5"></i>
                        Confirm Booking
                    </button>
                </div>
            </div>
        `;
        UI.openModal();
        lucide.createIcons();
    },

    setDuration: (hrs) => {
        const h = Math.max(1, Math.min(12, parseInt(hrs) || 1));
        MapView._bookingDuration = h;

        // Update preset button styles
        [1, 2, 3, 4].forEach(n => {
            const btn = document.getElementById(`dur-btn-${n}`);
            if (!btn) return;
            btn.className = n === h
                ? 'py-2.5 rounded-xl text-sm font-bold transition-all border-2 bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                : 'py-2.5 rounded-xl text-sm font-bold transition-all border-2 bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300';
        });

        // Compute end time from SELECTED start time (not current clock!)
        const endStr = MapView._addHours(MapView.selectedTime, h);
        const endEl = document.getElementById('end-time-display');
        if (endEl) endEl.textContent = endStr;

        // Sync custom input
        const customInput = document.getElementById('custom-duration');
        if (customInput) customInput.value = [1, 2, 3, 4].includes(h) ? '' : h;
    },

    confirmBooking: (seatId) => {
        const duration = MapView._bookingDuration || 2;
        const result = Data.bookSeat(seatId, MapView.selectedDate, MapView.currentFloor, duration, MapView.selectedTime);
        if (result.success) {
            UI.closeModal();
            // Re-render the map with updated seat status
            const container = document.getElementById('app-content');
            if (container) {
                MapView.render(container);
                lucide.createIcons();
            }
        } else {
            alert(result.message);
            if (!appState.isAuthenticated) Router.navigate('login');
        }
    }
};

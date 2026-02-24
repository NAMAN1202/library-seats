/**
 * View: Reservation (Refactored for Clean Cards)
 */
const ReservationView = {
    render: (container) => {
        const user = Data.getUser();
        // Separate history into active, upcoming, completed for demo visuals
        // Logic: 'active' -> active card, others -> list
        const activeBooking = user.history.find(h => h.status === 'active');
        const upcomingBookings = user.history.filter(h => h.status === 'upcoming'); // Mock if needed
        const completedBookings = user.history.filter(h => h.status === 'completed');

        container.innerHTML = `
            <div class="h-full bg-slate-50 p-4 md:p-8 overflow-y-auto">
                <div class="mb-8">
                    <h1 class="text-3xl font-bold text-slate-900">My Reservations</h1>
                    <p class="text-slate-500 mt-1">Manage your library seat bookings</p>
                </div>

                <!-- Stats Row -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <!-- Active Count -->
                    <div class="bg-green-50 rounded-2xl p-6 border border-green-100 relative overflow-hidden">
                        <div class="absolute top-4 right-4 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white">
                            <i data-lucide="ticket" class="w-5 h-5"></i>
                        </div>
                        <p class="text-green-700 font-medium mb-1">Active</p>
                        <h2 class="text-4xl font-bold text-slate-900">${activeBooking ? 1 : 0}</h2>
                    </div>

                    <!-- Upcoming Count -->
                    <div class="bg-blue-50 rounded-2xl p-6 border border-blue-100 relative overflow-hidden">
                         <div class="absolute top-4 right-4 w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                            <i data-lucide="clock" class="w-5 h-5"></i>
                        </div>
                        <p class="text-blue-700 font-medium mb-1">Upcoming</p>
                        <h2 class="text-4xl font-bold text-slate-900">${upcomingBookings.length}</h2>
                    </div>

                     <!-- Completed Count -->
                    <div class="bg-purple-50 rounded-2xl p-6 border border-purple-100 relative overflow-hidden">
                         <div class="absolute top-4 right-4 w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white">
                            <i data-lucide="check-circle" class="w-5 h-5"></i>
                        </div>
                        <p class="text-purple-700 font-medium mb-1">Completed</p>
                        <h2 class="text-4xl font-bold text-slate-900">${completedBookings.length + (activeBooking ? 0 : 1)}</h2>
                    </div>
                </div>

                <!-- Active Booking Card (Large) -->
                ${activeBooking ? ReservationView.renderActiveCard(activeBooking) : ''}

                <!-- No Booking State -->
                ${!activeBooking ? `
                <div class="mt-8 bg-white rounded-2xl p-8 border border-slate-100 text-center">
                    <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i data-lucide="calendar-x" class="w-8 h-8 text-slate-400"></i>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 mb-2">No Active Booking</h3>
                    <p class="text-slate-500 mb-6">You don't have any active reservations right now.</p>
                    <button onclick="Router.navigate('map')" class="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors">
                        Book a Seat
                    </button>
                </div>
                ` : ''}

            </div>
        `;
    },

    renderActiveCard: (booking) => {
        const res = appState ? appState.currentReservation : null;
        const startTimeStr = booking.selectedStartTime || (res ? (() => {
            const d = new Date(res.startTime);
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        })() : '--:--');
        const dur = booking.durationHours || (res ? res.durationHours : 2);
        const endTimeStr = (() => {
            if (!startTimeStr || startTimeStr === '--:--') return '--:--';
            const [h, m] = startTimeStr.split(':').map(Number);
            const end = new Date(); end.setHours(h + dur, m, 0, 0);
            return end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        })();
        const floorName = booking.floor || (res ? res.floor : 'Library');

        return `
            <div class="bg-green-50 rounded-2xl p-6 border border-green-100 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
                <div class="flex items-center mb-6 md:mb-0">
                    <div class="w-20 h-20 rounded-2xl bg-green-500 flex flex-col items-center justify-center text-white shadow-lg shadow-green-200 mr-6">
                        <span class="text-xs opacity-80">Seat</span>
                        <span class="text-3xl font-bold">${booking.seatId}</span>
                    </div>
                    <div>
                        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-200 text-green-800 mb-2">
                            <span class="w-2 h-2 rounded-full bg-green-600 mr-2 animate-pulse"></span>
                            Active Now
                        </span>
                        <h3 class="text-xl font-bold text-slate-900">${floorName}</h3>
                        <div class="flex items-center text-slate-600 text-sm mt-2">
                             <i data-lucide="calendar" class="w-4 h-4 mr-2"></i> ${booking.date || 'Today'}
                             <span class="mx-3">•</span>
                             <i data-lucide="clock" class="w-4 h-4 mr-2"></i> ${startTimeStr} – ${endTimeStr}
                             <span class="mx-3">•</span>
                             <i data-lucide="timer" class="w-4 h-4 mr-2"></i> ${dur}h
                        </div>
                    </div>
                </div>
                
                <div class="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
                     <button onclick="Router.navigate('map')" class="px-8 py-3 bg-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-200 hover:bg-green-700 transition-colors flex items-center justify-center">
                        View on Map
                     </button>
                     <button onclick="ReservationView.handleCancel('${booking.id}')" class="px-8 py-3 bg-white text-red-500 font-bold rounded-xl border border-red-100 hover:bg-red-50 transition-colors">
                        Cancel
                     </button>
                </div>
            </div>
        `;
    },

    handleCancel: (id) => {
        if (confirm('Cancel this booking?')) {
            Data.cancelReservation();
            // Re-render
            Router.navigate('reservation');
        }
    },

    handleModify: () => {
        // For now, modify just cancels and redirects to map to re-book
        if (confirm('To modify your booking, we will cancel the current one so you can choose a new seat/time. Proceed?')) {
            Data.cancelReservation();
            Router.navigate('map');
        }
    }
};

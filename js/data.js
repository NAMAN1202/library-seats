/**
 * Mock Data & State Management
 */

const ZONES = {
    quiet: { id: 'quiet', name: 'Quiet Zone', color: 'bg-green-100 border-green-300', text: 'text-green-800' },
    collab: { id: 'collab', name: 'Collaborative Area', color: 'bg-yellow-100 border-yellow-300', text: 'text-yellow-800' },
    media: { id: 'media', name: 'Media Lab', color: 'bg-indigo-100 border-indigo-300', text: 'text-indigo-800' }
};

const SEATS = Array.from({ length: 64 }, (_, i) => {
    const row = Math.floor(i / 8) + 1;
    const col = (i % 8) + 1;
    const rowLabel = String.fromCharCode(64 + row);
    const id = `${rowLabel}${col}`;
    const isOccupied = [2, 5, 8, 12, 15, 18, 21, 24, 30, 35, 42, 50, 55, 60].includes(i + 1);

    return {
        id: id,
        row: row,
        col: col,
        zone: row <= 4 ? 'quiet' : 'collab',
        status: isOccupied ? 'occupied' : 'available',
        features: i % 2 === 0 ? ['power'] : ['window'],
        floor: 'Ground Floor'
    };
});

const USER = {
    name: '',
    email: '',
    password: '',
    id: '',
    rollNo: '',
    branch: '',
    role: 'guest',
    registered: false,
    preferences: {
        emailReminders: true,
        favoriteZones: ['quiet'],
    },
    history: []
};

// In-memory accounts store (persisted via localStorage)
let accounts = {}; // keyed by email

// State
let appState = {
    seats: [...SEATS],
    user: { ...USER },
    currentReservation: null,
    activeFilter: 'all',
    isAuthenticated: false
};

function loadState() {
    const saved = localStorage.getItem('library_seat_app_state_v5');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            appState = parsed.appState || appState;
            accounts = parsed.accounts || {};
        } catch (e) {
            console.warn('Failed to parse state', e);
        }
    }
}

function saveState() {
    localStorage.setItem('library_seat_app_state_v5', JSON.stringify({ appState, accounts }));
}

const Data = {
    getSeats: (floor = 'Ground Floor', date = 'Today') => {
        const seedStr = floor + date;
        let seed = 0;
        for (let i = 0; i < seedStr.length; i++) seed += seedStr.charCodeAt(i);

        const reservation = appState.currentReservation;
        const userBookedSeatId = (reservation && reservation.floor === floor) ? reservation.seatId : null;

        return appState.seats.map((seat, index) => {
            const isOccupied = ((seed + index) % 3 === 0) || ((seed + index) % 7 === 0);
            const isUserBooked = (seat.id === userBookedSeatId);

            return {
                ...seat,
                status: isUserBooked ? 'booked' : (isOccupied ? 'occupied' : 'available'),
                floor: floor
            };
        });
    },

    getAvailableSeats: () => appState.seats.filter(s => s.status === 'available'),

    // NEW: Create a new account (called from RegisterView)
    createAccount: (details) => {
        const email = details.email.toLowerCase().trim();
        if (accounts[email]) {
            return { success: false, message: 'An account with this email already exists.' };
        }
        // Enforce unique roll number
        const rollNoDuplicate = Object.values(accounts).find(
            a => a.rollNo && a.rollNo.trim().toLowerCase() === details.rollNo.trim().toLowerCase()
        );
        if (rollNoDuplicate) {
            return { success: false, message: 'A student with this roll number is already registered.' };
        }
        accounts[email] = {
            email,
            password: details.password,
            name: details.name,
            rollNo: details.rollNo,
            branch: details.branch
        };
        saveState();
        return { success: true };
    },

    registerUser: (details) => {
        appState.user = {
            ...appState.user,
            name: details.name,
            email: details.email || '',
            rollNo: details.rollNo,
            branch: details.branch,
            id: details.rollNo,
            registered: true
        };
        saveState();
        return { success: true };
    },

    updateUser: (updates) => {
        appState.user = { ...appState.user, ...updates };
        // Also sync to accounts store if email matches
        const email = appState.user.email;
        if (email && accounts[email]) {
            accounts[email] = { ...accounts[email], ...updates };
        }
        saveState();
    },

    bookSeat: (seatId, date = 'Today', floor = 'Ground Floor', durationHours = 2, selectedStartTime = null) => {
        if (!appState.isAuthenticated) {
            return { success: false, message: 'You must be logged in to book a seat.' };
        }
        if (appState.currentReservation) {
            return { success: false, message: 'You already have an active booking. Cancel it first.' };
        }

        // Compute start from selected time on map (e.g. "14:00"), not current clock
        let startDate = new Date();
        if (selectedStartTime) {
            const [h, m] = selectedStartTime.split(':').map(Number);
            startDate.setHours(h, m, 0, 0);
        }
        const expiry = new Date(startDate.getTime() + durationHours * 60 * 60000);

        appState.currentReservation = {
            id: 'res-' + Math.random().toString(36).substr(2, 9),
            seatId: seatId,
            floor: floor,
            startTime: startDate.toISOString(),
            expiryTime: expiry.toISOString(),
            durationHours: durationHours,
            selectedStartTime: selectedStartTime || startDate.toTimeString().slice(0, 5),
            date: date
        };

        appState.user.history.unshift({
            id: appState.currentReservation.id,
            seatId: seatId,
            floor: floor,
            status: 'active',
            date: date,
            durationHours: durationHours,
            selectedStartTime: appState.currentReservation.selectedStartTime
        });

        saveState();
        return { success: true };
    },

    cancelReservation: (bookingId) => {
        if (appState.currentReservation) {
            const seatIndex = appState.seats.findIndex(s => s.id === appState.currentReservation.seatId);
            if (seatIndex !== -1) appState.seats[seatIndex].status = 'available';

            const historyIndex = appState.user.history.findIndex(h => h.id === appState.currentReservation.id);
            if (historyIndex !== -1) appState.user.history[historyIndex].status = 'cancelled';

            appState.currentReservation = null;
        } else {
            const historyIndex = bookingId
                ? appState.user.history.findIndex(h => h.id === bookingId)
                : appState.user.history.findIndex(h => h.status === 'active');

            if (historyIndex !== -1) {
                const entry = appState.user.history[historyIndex];
                const seatIndex = appState.seats.findIndex(s => s.id === entry.seatId);
                if (seatIndex !== -1) appState.seats[seatIndex].status = 'available';
                appState.user.history[historyIndex].status = 'cancelled';
            }
        }
        saveState();
    },

    getUser: () => appState.user,

    // Returns all registered student accounts (for admin panel)
    getAllStudents: () => Object.values(accounts),

    // Forgot password: look up by roll number, return masked email + password
    forgotPassword: (rollNo) => {
        const trimmed = rollNo.trim().toLowerCase();
        const account = Object.values(accounts).find(
            a => a.rollNo && a.rollNo.trim().toLowerCase() === trimmed
        );
        if (!account) {
            return { success: false, message: 'No account found with this roll number.' };
        }
        // Mask email: show first 2 chars + *** + domain
        const [local, domain] = account.email.split('@');
        const masked = local.slice(0, 2) + '***@' + domain;
        return { success: true, maskedEmail: masked, password: account.password, name: account.name };
    },

    // NEW: Student login with email + password
    loginStudent: (email, password) => {
        const emailKey = email.toLowerCase().trim();
        const account = accounts[emailKey];
        if (!account) {
            return { success: false, message: 'No account found with this email. Please register first.' };
        }
        if (account.password !== password) {
            return { success: false, message: 'Incorrect password. Please try again.' };
        }
        // Restore user from account
        appState.user = {
            ...USER,
            name: account.name,
            email: account.email,
            rollNo: account.rollNo,
            branch: account.branch,
            id: account.rollNo,
            role: 'student',
            registered: true,
            history: appState.user.email === account.email ? appState.user.history : []
        };
        appState.isAuthenticated = true;
        saveState();
        return { success: true };
    },

    login: (role, credentials) => {
        if (role === 'admin') {
            if (credentials.password === 'admin123') {
                appState.user.role = 'admin';
                appState.isAuthenticated = true;
                saveState();
                return { success: true };
            }
            return { success: false, message: 'Invalid Admin Password' };
        }

        if (role === 'student') {
            appState.user.role = 'student';
            appState.isAuthenticated = true;
            saveState();
            return { success: true };
        }
    },

    logout: () => {
        appState.isAuthenticated = false;
        appState.user = { ...USER };
        appState.currentReservation = null;
        saveState();
        // Always land on login page after logout
        window.location.hash = 'login';
        window.location.reload();
    }
};

loadState();

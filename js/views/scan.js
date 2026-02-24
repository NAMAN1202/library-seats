/**
 * View: Scan
 */
const ScanView = {
    render: (container) => {
        container.innerHTML = `
            <div class="flex flex-col h-full bg-black relative">
                <!-- Camera Overlay -->
                <div class="flex-1 relative overflow-hidden flex flex-col items-center justify-center">
                    
                    <!-- Simulating Camera Feed -->
                    <div class="absolute inset-0 bg-slate-900">
                        <div class="w-full h-full opacity-30" style="background-image: url('https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80'); background-size: cover; background-position: center;"></div>
                    </div>

                    <!-- Scan Guide -->
                    <div class="relative z-10 p-8 flex flex-col items-center text-center">
                         <div class="w-64 h-64 border-2 border-white/50 rounded-3xl relative mb-8">
                             <div class="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl -mt-1 -ml-1"></div>
                             <div class="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl -mt-1 -mr-1"></div>
                             <div class="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl -mb-1 -ml-1"></div>
                             <div class="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl -mb-1 -mr-1"></div>
                             
                             <!-- Scanning Animation -->
                             <div class="absolute top-0 left-0 w-full h-1 bg-blue-500/80 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-scan"></div>
                         </div>

                         <h2 class="text-white text-xl font-bold mb-2">Scan QR Code</h2>
                         <p class="text-white/60 text-sm max-w-xs">Align the desk QR code within the frame to check-in or book instantly.</p>
                    </div>

                    <!-- Cancel / Back -->
                    <button onclick="Router.navigate('map')" class="absolute top-6 left-6 p-2 bg-black/40 text-white rounded-full backdrop-blur-md z-50">
                        <i data-lucide="arrow-left" class="w-6 h-6"></i>
                    </button>
                </div>

                <!-- Simulation Controls (since we can't really scan) -->
                <div class="bg-white p-6 rounded-t-3xl -mt-6 relative z-20">
                    <h3 class="text-center font-bold text-slate-900 mb-4">Detected Codes</h3>
                    <div class="space-y-3">
                        <button onclick="ScanView.simulateScan('1A')" class="w-full py-3 px-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl flex items-center justify-between transition-all group">
                             <div class="flex items-center">
                                 <div class="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold mr-3 group-hover:bg-blue-100 group-hover:text-blue-600">1A</div>
                                 <span class="text-slate-700 font-medium">Seat 1A (Quiet Zone)</span>
                             </div>
                             <i data-lucide="chevron-right" class="w-5 h-5 text-slate-400"></i>
                        </button>
                        <button onclick="ScanView.simulateScan('C1')" class="w-full py-3 px-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-xl flex items-center justify-between transition-all group">
                             <div class="flex items-center">
                                 <div class="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold mr-3 group-hover:bg-blue-100 group-hover:text-blue-600">C1</div>
                                 <span class="text-slate-700 font-medium">Seat C1 (Collab)</span>
                             </div>
                             <i data-lucide="chevron-right" class="w-5 h-5 text-slate-400"></i>
                         </button>
                    </div>
                </div>
            </div>
            
            <style>
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
                .animate-scan {
                    animation: scan 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                }
            </style>
        `;
    },

    simulateScan: (seatId) => {
        const seats = Data.getSeats();
        const seat = seats.find(s => s.id === seatId);

        if (seat.status === 'available') {
            // Instant Book prompt
            if (confirm('Seat ' + seatId + ' is available. Book it now?')) {
                const result = Data.bookSeat(seatId);
                if (result.success) Router.navigate('reservation');
            }
        } else {
            alert('This seat is currently occupied.');
        }
    }
};

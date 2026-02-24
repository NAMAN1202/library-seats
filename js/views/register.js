/**
 * View: Register - Full Account Creation Form
 */
const RegisterView = {
    render: (container) => {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-slate-50">

                <!-- Background Decor -->
                <div class="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-600 to-transparent -z-10 opacity-80"></div>
                <div class="absolute top-10 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div class="absolute top-10 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

                <div class="w-full max-w-md overflow-y-auto max-h-full pb-6">

                    <!-- Header -->
                    <div class="text-center mb-6">
                        <div class="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center mx-auto mb-3 border border-slate-100">
                            <i data-lucide="user-plus" class="w-8 h-8 text-blue-600"></i>
                        </div>
                        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Create Account</h1>
                        <p class="text-slate-500 text-sm mt-1">Join the Library Booking System</p>
                    </div>

                    <!-- Card -->
                    <div class="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                        <form id="register-form" onsubmit="RegisterView.handleSubmit(event)" class="p-8 space-y-4">

                            <!-- Error Message -->
                            <div id="reg-error" class="hidden bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
                                <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i>
                                <span id="reg-error-msg"></span>
                            </div>

                            <!-- Full Name -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                <div class="relative">
                                    <i data-lucide="user" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input type="text" name="name" required placeholder="e.g. Alex Chen"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                </div>
                            </div>

                            <!-- Email -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                <div class="relative">
                                    <i data-lucide="mail" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input type="email" name="email" required placeholder="you@university.edu"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                </div>
                            </div>

                            <!-- Password -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Password</label>
                                <div class="relative">
                                    <i data-lucide="lock" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input type="password" name="password" id="reg-password" required placeholder="Min. 6 characters"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-12 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                    <button type="button" onclick="RegisterView.togglePassword()"
                                        class="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 transition-colors">
                                        <i id="reg-eye" data-lucide="eye" class="w-5 h-5"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Roll Number -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Student Roll Number</label>
                                <div class="relative">
                                    <i data-lucide="hash" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input type="text" name="rollNo" required placeholder="e.g. 21BCS1024"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                </div>
                            </div>

                            <!-- Branch -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Branch / Department</label>
                                <div class="relative">
                                    <i data-lucide="book-open" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <select name="branch" required
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                                        <option value="" disabled selected>Select Branch</option>
                                        <option value="CSE">Computer Science (CSE)</option>
                                        <option value="ECE">Electronics &amp; Comm (ECE)</option>
                                        <option value="ME">Mechanical (ME)</option>
                                        <option value="CE">Civil (CE)</option>
                                        <option value="EE">Electrical (EE)</option>
                                        <option value="IT">Information Technology (IT)</option>
                                        <option value="AI">Artificial Intelligence (AI/DS)</option>
                                        <option value="BT">Biotechnology (BT)</option>
                                        <option value="CHE">Chemical (CHE)</option>
                                        <option value="OTHER">Other / Faculty</option>
                                    </select>
                                    <i data-lucide="chevron-down" class="absolute right-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none"></i>
                                </div>
                            </div>

                            <!-- Submit -->
                            <button type="submit"
                                class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 mt-2">
                                <i data-lucide="check-circle" class="w-5 h-5"></i>
                                Create Account
                            </button>
                        </form>

                        <div class="px-8 pb-6 text-center -mt-2">
                            <p class="text-slate-500 text-sm">
                                Already have an account?
                                <button onclick="Router.navigate('login')" class="text-blue-600 font-bold hover:underline ml-1">Sign In</button>
                            </p>
                        </div>

                        <div class="bg-slate-50 p-4 text-center border-t border-slate-100">
                            <p class="text-xs text-slate-400">By creating an account, you agree to Library Rules &amp; Regulations</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    togglePassword: () => {
        const input = document.getElementById('reg-password');
        const icon = document.getElementById('reg-eye');
        if (input.type === 'password') {
            input.type = 'text';
            icon.setAttribute('data-lucide', 'eye-off');
        } else {
            input.type = 'password';
            icon.setAttribute('data-lucide', 'eye');
        }
        lucide.createIcons();
    },

    showError: (msg) => {
        const el = document.getElementById('reg-error');
        const msgEl = document.getElementById('reg-error-msg');
        if (el && msgEl) {
            msgEl.textContent = msg;
            el.classList.remove('hidden');
            lucide.createIcons();
        }
    },

    handleSubmit: (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const details = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password'),
            rollNo: formData.get('rollNo'),
            branch: formData.get('branch')
        };

        if (details.password.length < 6) {
            RegisterView.showError('Password must be at least 6 characters.');
            return;
        }

        // 1. Create account in accounts store
        const accountResult = Data.createAccount(details);
        if (!accountResult.success) {
            RegisterView.showError(accountResult.message);
            return;
        }

        // 2. Log the user in immediately
        Data.loginStudent(details.email, details.password);
        UI.renderSidebar();
        Router.navigate('map');
    }
};

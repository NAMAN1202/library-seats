/**
 * View: Login - Email/Password + Forgot Password via Roll Number
 */
const LoginView = {
    render: (container) => {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-slate-50">

                <!-- Background Blobs -->
                <div class="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                <div class="absolute bottom-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10"></div>

                <div class="w-full max-w-md">

                    <!-- Logo -->
                    <div class="text-center mb-8">
                        <div class="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-4 transform -rotate-6 border border-slate-100">
                            <i data-lucide="library" class="w-10 h-10 text-blue-600"></i>
                        </div>
                        <h1 class="text-4xl font-extrabold text-slate-900 tracking-tight">Library App</h1>
                        <p class="text-slate-500 mt-1">Sign in to your account</p>
                    </div>

                    <!-- Login Card -->
                    <div class="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                        <form id="login-form" onsubmit="LoginView.handleStudentLogin(event)" class="p-8 space-y-5">

                            <!-- Error -->
                            <div id="login-error" class="hidden bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
                                <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i>
                                <span id="login-error-msg"></span>
                            </div>

                            <!-- Email -->
                            <div class="space-y-1">
                                <label class="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                <div class="relative">
                                    <i data-lucide="mail" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input id="login-email" type="email" required placeholder="you@university.edu"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                </div>
                            </div>

                            <!-- Password -->
                            <div class="space-y-1">
                                <div class="flex justify-between items-center ml-1">
                                    <label class="text-sm font-bold text-slate-700">Password</label>
                                    <button type="button" onclick="LoginView.showForgotModal()"
                                        class="text-xs text-blue-600 font-semibold hover:underline">
                                        Forgot password?
                                    </button>
                                </div>
                                <div class="relative">
                                    <i data-lucide="lock" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                                    <input id="login-password" type="password" required placeholder="Enter your password"
                                        class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-12 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                                    <button type="button" onclick="LoginView.togglePassword('login-password', 'login-eye')"
                                        class="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 transition-colors">
                                        <i id="login-eye" data-lucide="eye" class="w-5 h-5"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Submit -->
                            <button type="submit"
                                class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 mt-2">
                                <i data-lucide="log-in" class="w-5 h-5"></i>
                                Sign In
                            </button>
                        </form>

                        <div class="px-8 pb-6 text-center -mt-2">
                            <p class="text-slate-500 text-sm">
                                Don't have an account?
                                <button onclick="Router.navigate('register')" class="text-blue-600 font-bold hover:underline ml-1">Create Account</button>
                            </p>
                        </div>

                        <!-- Divider -->
                        <div class="border-t border-slate-100 mx-6"></div>

                        <!-- Admin Access -->
                        <div class="p-6">
                            <button onclick="LoginView.handleAdminClick()"
                                class="group w-full relative bg-slate-50 p-4 rounded-2xl border border-slate-200 hover:border-purple-400 hover:bg-purple-50 transition-all text-left flex items-center justify-between">
                                <div class="flex items-center">
                                    <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mr-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                        <i data-lucide="shield-check" class="w-5 h-5"></i>
                                    </div>
                                    <div>
                                        <p class="font-bold text-slate-800 group-hover:text-purple-700 transition-colors text-sm">Admin Access</p>
                                        <p class="text-xs text-slate-400">Monitor usage & view student registry</p>
                                    </div>
                                </div>
                                <i data-lucide="chevron-right" class="w-4 h-4 text-slate-300 group-hover:text-purple-400 transition-colors"></i>
                            </button>
                        </div>
                    </div>

                    <p class="text-center text-slate-400 text-xs mt-6">v2.0 • University Library System</p>
                </div>
            </div>

            <!-- Forgot Password Modal -->
            <div id="forgot-modal" class="fixed inset-0 z-[60] hidden flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6">
                    <div class="flex justify-between items-center mb-5">
                        <div>
                            <h3 class="text-lg font-bold text-slate-900">Forgot Credentials?</h3>
                            <p class="text-xs text-slate-500 mt-0.5">Enter your roll number to recover</p>
                        </div>
                        <button onclick="LoginView.hideForgotModal()" class="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                            <i data-lucide="x" class="w-4 h-4 text-slate-500"></i>
                        </button>
                    </div>

                    <!-- Forgot error -->
                    <div id="forgot-error" class="hidden bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 mb-4 flex items-center gap-2">
                        <i data-lucide="alert-circle" class="w-4 h-4"></i>
                        <span id="forgot-error-msg"></span>
                    </div>

                    <!-- Result box -->
                    <div id="forgot-result" class="hidden bg-green-50 border border-green-200 rounded-2xl p-4 mb-4 space-y-2">
                        <p class="text-sm font-bold text-green-800">Account Found!</p>
                        <div class="text-sm text-green-700 space-y-1">
                            <p>👤 Name: <span id="forgot-name" class="font-semibold"></span></p>
                            <p>📧 Email: <span id="forgot-email" class="font-semibold font-mono"></span></p>
                            <p>🔑 Password: <span id="forgot-pass" class="font-semibold font-mono bg-green-100 px-2 py-0.5 rounded"></span></p>
                        </div>
                    </div>

                    <div class="relative mb-4">
                        <i data-lucide="id-card" class="absolute left-4 top-3.5 w-5 h-5 text-slate-400"></i>
                        <input id="forgot-rollno" type="text" placeholder="Enter your Roll Number (e.g. CS2024001)"
                            class="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                    </div>

                    <button onclick="LoginView.handleForgot()"
                        class="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                        <i data-lucide="search" class="w-4 h-4"></i>
                        Find My Account
                    </button>
                </div>
            </div>
        `;
        lucide.createIcons();
    },

    togglePassword: (inputId, iconId) => {
        const input = document.getElementById(inputId);
        const icon = document.getElementById(iconId);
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
        const el = document.getElementById('login-error');
        const msgEl = document.getElementById('login-error-msg');
        if (el && msgEl) { msgEl.textContent = msg; el.classList.remove('hidden'); }
    },

    showForgotModal: () => {
        const m = document.getElementById('forgot-modal');
        if (m) {
            m.classList.remove('hidden');
            // Reset state
            document.getElementById('forgot-error').classList.add('hidden');
            document.getElementById('forgot-result').classList.add('hidden');
            document.getElementById('forgot-rollno').value = '';
            lucide.createIcons();
        }
    },

    hideForgotModal: () => {
        const m = document.getElementById('forgot-modal');
        if (m) m.classList.add('hidden');
    },

    handleForgot: () => {
        const rollNo = document.getElementById('forgot-rollno').value.trim();
        const errEl = document.getElementById('forgot-error');
        const errMsg = document.getElementById('forgot-error-msg');
        const resEl = document.getElementById('forgot-result');

        errEl.classList.add('hidden');
        resEl.classList.add('hidden');

        if (!rollNo) {
            errMsg.textContent = 'Please enter your roll number.';
            errEl.classList.remove('hidden');
            return;
        }

        const result = Data.forgotPassword(rollNo);
        if (!result.success) {
            errMsg.textContent = result.message;
            errEl.classList.remove('hidden');
            return;
        }

        document.getElementById('forgot-name').textContent = result.name;
        document.getElementById('forgot-email').textContent = result.maskedEmail;
        document.getElementById('forgot-pass').textContent = result.password;
        resEl.classList.remove('hidden');
    },

    handleStudentLogin: (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const result = Data.loginStudent(email, password);
        if (result.success) {
            UI.renderSidebar();
            Router.navigate('map');
        } else {
            LoginView.showError(result.message);
        }
    },

    handleAdminClick: () => {
        const password = prompt('Enter Admin Password (demo: admin123):');
        if (password) {
            const result = Data.login('admin', { password });
            if (result.success) {
                UI.renderSidebar();
                Router.navigate('admin');
            } else {
                alert(result.message);
            }
        }
    }
};

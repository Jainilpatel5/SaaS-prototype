// --- 1. PAGE CONTENT DEFINITIONS ---
// All HTML content is stored as JavaScript strings for dynamic loading.

const pageContent = {
    // 1. HOME PAGE (INDEX)
    'home': `
        <section class="py-20 lg:py-32 text-center">
            <div class="max-w-4xl mx-auto px-4">
                <p class="text-indigo-400 font-semibold mb-3 tracking-wider">🚀 The Future of Enterprise Management</p>
                <h1 class="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                    Unlock <span class="text-indigo-400">Productivity</span> with Next-Gen AI Workflow.
                </h1>
                <p class="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                    **[Your Product Name]** is the only SaaS platform that uses predictive modeling to automate your most complex business processes, reducing operational costs by up to 40%.
                </p>
                <div class="flex justify-center space-x-4">
                    <a href="#signup" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl shadow-xl hover:shadow-indigo-500/50 nav-link">
                        Start 14-Day Free Trial
                    </a>
                    <a href="#demo" class="bg-transparent border border-indigo-500 text-indigo-400 text-lg font-semibold py-3 px-8 rounded-xl hover:bg-indigo-500/10 transition duration-300 nav-link">
                        Book a Live Demo
                    </a>
                </div>
            </div>
        </section>
        <section class="py-12 border-t border-b border-slate-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p class="text-sm font-medium text-slate-500 uppercase tracking-wider mb-6">Trusted by innovators at companies like:</p>
                <div class="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-70">
                    <span class="text-3xl font-light text-slate-500">ACME Corp</span>
                    <span class="text-3xl font-light text-slate-500">GLOBEX</span>
                    <span class="text-3xl font-light text-slate-500">Oscorp</span>
                    <span class="text-3xl font-light text-slate-500">Stark Inc.</span>
                    <span class="text-3xl font-light text-slate-500">Waystar</span>
                </div>
            </div>
        </section>
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 class="text-3xl md:text-4xl font-bold text-center mb-16">
                    Engineered for <span class="text-indigo-400">Maximum Efficiency</span>.
                </h2>
                <div class="grid md:grid-cols-3 gap-12">
                    <div class="p-6 bg-slate-800 rounded-xl shadow-2xl border-t-4 border-indigo-500">
                        <svg class="w-10 h-10 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-4 1m0 0l-1-4m1 4l4-1m4-4H9.75m4.5-4h-4.5m4.5 0l1.75-4.5M12 9V4m0 5h5.25m-5.25 0l-1.75 4.5"></path></svg>
                        <h3 class="text-xl font-semibold mb-3">AI-Powered Automation</h3>
                        <p class="text-slate-400">Automate repetitive tasks using our proprietary machine learning models, freeing up your team for strategic work.</p>
                    </div>
                    <div class="p-6 bg-slate-800 rounded-xl shadow-2xl border-t-4 border-indigo-500">
                        <svg class="w-10 h-10 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        <h3 class="text-xl font-semibold mb-3">Real-Time Data Sync</h3>
                        <p class="text-slate-400">Connect to hundreds of third-party apps with our robust API, ensuring your data is always current and consistent.</p>
                    </div>
                    <div class="p-6 bg-slate-800 rounded-xl shadow-2xl border-t-4 border-indigo-500">
                        <svg class="w-10 h-10 text-indigo-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2c4.142 0 7.76 2.585 9.22 6.22l-1.39 1.39c-.58.58-1.52.58-2.1 0L17 8.5V9a6 6 0 100 12h-3v-2h3a4 4 0 100-8h-3V7a3 3 0 00-3-3H9a3 3 0 00-3 3v2H4a4 4 0 100 8h3v2H4a6 6 0 01-6-6V9a6 6 0 016-6z"></path></svg>
                        <h3 class="text-xl font-semibold mb-3">Enterprise-Grade Security</h3>
                        <p class="text-slate-400">SOC 2 compliant and fully GDPR ready. Your sensitive data is encrypted and secure with 24/7 monitoring.</p>
                    </div>
                </div>
                <div class="text-center mt-12">
                    <a href="#features" class="text-indigo-400 font-semibold text-lg hover:text-indigo-300 nav-link">
                        See all 20+ Features &rarr;
                    </a>
                </div>
            </div>
        </section>
        <section class="py-16 bg-slate-900">
            <div class="max-w-4xl mx-auto px-4 text-center">
                <blockquote class="text-2xl italic text-slate-300 leading-relaxed mb-6">
                    "Since integrating [Your Product Name], our team's response time has improved by 65%. It's an indispensable tool for our global operations."
                </blockquote>
                <div class="text-indigo-400 font-semibold">— Jane Doe, CTO at Acme Corp.</div>
                <div class="text-sm text-slate-500">Global Tech Solutions</div>
            </div>
        </section>
    `,

    // 2. FEATURES PAGE
    'features': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Powerful Features for Modern Workflows</h1>
                    <p class="text-xl text-slate-400 max-w-3xl mx-auto">
                        Explore the full suite of tools that make **[Your Product Name]** the market leader in predictive automation.
                    </p>
                </header>
                <div class="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <span class="text-sm font-semibold uppercase text-indigo-400 tracking-wider">Predictive AI</span>
                        <h2 class="text-3xl font-bold mt-2 mb-4">Intelligent Task Routing</h2>
                        <p class="text-lg text-slate-400 mb-6">Our proprietary algorithm analyzes team load, skill set, and urgency to automatically assign tasks, drastically cutting down on manual distribution time.</p>
                        <ul class="space-y-3 text-slate-300">
                            <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> 99% routing accuracy</li>
                            <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Automated load balancing</li>
                            <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Real-time queue visibility</li>
                        </ul>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl h-96 flex items-center justify-center text-slate-500">
                        [Image/Demo Video of the Feature Interface]
                    </div>
                </div>
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div class="bg-slate-800 p-6 rounded-xl h-96 flex items-center justify-center text-slate-500 order-2 md:order-1">
                        [Image/Chart of Integration Data Flow]
                    </div>
                    <div class="order-1 md:order-2">
                        <span class="text-sm font-semibold uppercase text-indigo-400 tracking-wider">Ecosystem Ready</span>
                        <h2 class="text-3xl font-bold mt-2 mb-4">Seamless, One-Click Integration</h2>
                        <p class="text-lg text-slate-400 mb-6">Stop migrating data manually. Our platform connects natively with over 300 business tools, maintaining data integrity across your entire stack.</p>
                        <a href="#integrations" class="text-indigo-400 font-semibold hover:text-indigo-300 nav-link">View All Integrations &rarr;</a>
                    </div>
                </div>
                <div class="text-center mt-20">
                    <a href="#signup" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl shadow-xl hover:shadow-indigo-500/50 nav-link">
                        Get Started with All Features
                    </a>
                </div>
            </div>
        </section>
    `,

    // 3. PRICING PAGE
    'pricing': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Simple, Transparent Pricing.</h1>
                    <p class="text-xl text-slate-400 max-w-3xl mx-auto">
                        Start with a free trial. Scale as your business grows. No hidden fees, ever.
                    </p>
                    <div class="mt-8 inline-flex p-1 bg-slate-800 rounded-lg">
                        <button class="px-4 py-2 text-sm font-medium rounded-md bg-indigo-500 text-white">Billed Monthly</button>
                        <button class="px-4 py-2 text-sm font-medium rounded-md text-slate-400 hover:text-white">Billed Annually (Save 20%)</button>
                    </div>
                </header>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="p-8 bg-slate-800 rounded-2xl border-2 border-slate-700 hover:border-indigo-500 transition duration-300">
                        <h2 class="text-2xl font-bold mb-2">Basic</h2>
                        <p class="text-slate-400 mb-6">The perfect starting point for individuals and small teams.</p>
                        <p class="text-5xl font-extrabold mb-8 text-white">$0<span class="text-xl font-normal text-slate-400">/month</span></p>
                        <a href="#signup" class="w-full block text-center btn-primary font-semibold py-3 rounded-xl nav-link">Start Free</a>
                        <div class="mt-8 pt-6 border-t border-slate-700">
                            <h3 class="text-lg font-semibold mb-4 text-white">What's Included:</h3>
                            <ul class="space-y-3 text-slate-400">
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> 5 User Seats</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Core Automation Engine</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> 1 Integration Connector</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg> Email Support Only</li>
                            </ul>
                        </div>
                    </div>
                    <div class="p-10 bg-slate-900 rounded-2xl border-4 border-indigo-500 shadow-2xl shadow-indigo-500/20 transform scale-105">
                        <div class="text-center">
                            <span class="inline-block bg-indigo-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase mb-4">Recommended</span>
                        </div>
                        <h2 class="text-3xl font-bold mb-2">Pro</h2>
                        <p class="text-slate-300 mb-6">Full power for growing businesses and advanced teams.</p>
                        <p class="text-6xl font-extrabold mb-8 text-white">$49<span class="text-xl font-normal text-slate-400">/user/month</span></p>
                        <a href="#signup" class="w-full block text-center btn-primary font-bold py-4 rounded-xl shadow-lg hover:shadow-indigo-500/50 nav-link">Get Pro Now</a>
                        <div class="mt-8 pt-6 border-t border-slate-700">
                            <h3 class="text-lg font-semibold mb-4 text-white">Everything in Basic, plus:</h3>
                            <ul class="space-y-3 text-slate-300">
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Unlimited User Seats</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> **Predictive AI Engine Unlocked**</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Unlimited Integrations</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> 24/7 Priority Chat Support</li>
                            </ul>
                        </div>
                    </div>
                    <div class="p-8 bg-slate-800 rounded-2xl border-2 border-slate-700 hover:border-indigo-500 transition duration-300">
                        <h2 class="text-2xl font-bold mb-2">Enterprise</h2>
                        <p class="text-slate-400 mb-6">Custom solutions for large organizations with strict compliance needs.</p>
                        <p class="text-5xl font-extrabold mb-8 text-white">Custom</p>
                        <a href="#demo" class="w-full block text-center bg-transparent border border-indigo-500 text-indigo-400 font-semibold py-3 rounded-xl hover:bg-indigo-500/10 nav-link">Contact Sales</a>
                        <div class="mt-8 pt-6 border-t border-slate-700">
                            <h3 class="text-lg font-semibold mb-4 text-white">Includes Pro, plus:</h3>
                            <ul class="space-y-3 text-slate-400">
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Dedicated Account Manager</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> **Custom SLA & Uptime Guarantee**</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> On-Premise Deployment Option</li>
                                <li class="flex items-center"><svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> SOC 2 / ISO 27001 Documentation</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <section class="mt-20 text-center">
                    <h2 class="text-2xl font-bold mb-4">Need help deciding?</h2>
                    <p class="text-lg text-slate-400 mb-6">Schedule a free consultation with our sales team to find the perfect fit for your enterprise.</p>
                    <a href="#demo" class="bg-indigo-500 text-white font-semibold py-3 px-8 rounded-xl hover:bg-indigo-600 nav-link">Book A Demo</a>
                </section>
            </div>
        </section>
    `,

    // 4. LOGIN PAGE
    'login': `
        <section class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-md w-full space-y-8 p-10 bg-slate-800 rounded-xl shadow-2xl border border-slate-700">
                <div class="text-center">
                    <h2 class="mt-6 text-3xl font-extrabold text-white">
                        Sign in to your account
                    </h2>
                    <p class="mt-2 text-sm text-slate-400">
                        Or <a href="#signup" class="font-medium text-indigo-400 hover:text-indigo-300 nav-link">start a 14-day free trial</a>
                    </p>
                </div>
                <form class="mt-8 space-y-6" onsubmit="alert('Login functionality is not active in the prototype. This form is for visualization only.'); return false;">
                    <div class="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label for="email-address" class="sr-only">Email address</label>
                            <input id="email-address" name="email" type="email" autocomplete="email" required
                                class="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Email address">
                        </div>
                        <div>
                            <label for="password" class="sr-only">Password</label>
                            <input id="password" name="password" type="password" autocomplete="current-password" required
                                class="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm mt-3"
                                placeholder="Password">
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center">
                            <input id="remember-me" name="remember-me" type="checkbox"
                                class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded bg-slate-700">
                            <label for="remember-me" class="ml-2 block text-sm text-slate-400">
                                Remember me
                            </label>
                        </div>
                        <div class="text-sm">
                            <a href="#" class="font-medium text-indigo-400 hover:text-indigo-300">
                                Forgot your password?
                            </a>
                        </div>
                    </div>
                    <div>
                        <button type="submit"
                            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white btn-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150">
                            Sign in
                        </button>
                    </div>
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-slate-700"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-slate-800 text-slate-400">
                                Or continue with
                            </span>
                        </div>
                    </div>
                    <div>
                        <button type="button"
                            class="w-full flex items-center justify-center py-2 px-4 border border-slate-700 rounded-md text-sm font-medium text-white hover:bg-slate-700 transition duration-150">
                             Sign in with Google
                        </button>
                    </div>
                </form>
            </div>
        </section>
    `,

    // 5. SIGN UP PAGE
    'signup': `
        <section class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-md w-full space-y-8 p-10 bg-slate-800 rounded-xl shadow-2xl border border-slate-700">
                <div class="text-center">
                    <h2 class="mt-6 text-3xl font-extrabold text-white">
                        Start your 14-Day Free Trial
                    </h2>
                    <p class="mt-2 text-sm text-slate-400">
                        No credit card required. Already have an account? 
                        <a href="#login" class="font-medium text-indigo-400 hover:text-indigo-300 nav-link">Sign In</a>
                    </p>
                </div>
                <form class="mt-8 space-y-6" onsubmit="alert('Signup functionality is not active in the prototype. This form is for visualization only.'); return false;">
                    <div class="rounded-md shadow-sm space-y-4">
                        <div>
                            <label for="full-name" class="sr-only">Full Name</label>
                            <input id="full-name" name="name" type="text" autocomplete="name" required
                                class="appearance-none relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Full Name">
                        </div>
                        <div>
                            <label for="work-email" class="sr-only">Work Email</label>
                            <input id="work-email" name="email" type="email" autocomplete="email" required
                                class="appearance-none relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Work Email Address">
                        </div>
                        <div>
                            <label for="new-password" class="sr-only">Create Password</label>
                            <input id="new-password" name="password" type="password" autocomplete="new-password" required
                                class="appearance-none relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                placeholder="Create Password">
                        </div>
                    </div>
                    <div class="flex items-center">
                        <input id="accept-terms" name="accept-terms" type="checkbox" required
                            class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded bg-slate-700">
                        <label for="accept-terms" class="ml-2 block text-sm text-slate-400">
                            I agree to the 
                            <a href="#tos" class="font-medium text-indigo-400 hover:text-indigo-300 nav-link">Terms of Service</a> and 
                            <a href="#privacy" class="font-medium text-indigo-400 hover:text-indigo-300 nav-link">Privacy Policy</a>.
                        </label>
                    </div>
                    <div>
                        <button type="submit"
                            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white btn-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150">
                            Create My Free Account
                        </button>
                    </div>
                    <div class="relative">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-slate-700"></div>
                        </div>
                        <div class="relative flex justify-center text-sm">
                            <span class="px-2 bg-slate-800 text-slate-400">
                                Or sign up with
                            </span>
                        </div>
                    </div>
                    <div>
                        <button type="button"
                            class="w-full flex items-center justify-center py-2 px-4 border border-slate-700 rounded-md text-sm font-medium text-white hover:bg-slate-700 transition duration-150">
                             Sign up with Microsoft
                        </button>
                    </div>
                </form>
            </div>
        </section>
    `,

    // 6. CASE STUDIES PAGE
    'casestudies': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Real Results. Real Stories.</h1>
                    <p class="text-xl text-slate-400 max-w-3xl mx-auto">
                        See how industry-leading companies are using [Your Product Name] to drive efficiency, reduce costs, and outperform the competition.
                    </p>
                </header>
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="group bg-slate-800 rounded-xl shadow-2xl overflow-hidden hover:shadow-indigo-500/30 transition duration-300 transform hover:-translate-y-1">
                        <div class="p-6">
                            <p class="text-sm font-semibold uppercase text-indigo-400 tracking-wider mb-2">Manufacturing</p>
                            <h2 class="text-2xl font-bold mb-4 text-white group-hover:text-indigo-400 transition">
                                ACME Corp: Cutting operational waste by 35% with predictive maintenance.
                            </h2>
                            <div class="flex justify-between items-center my-4 border-t border-b border-slate-700 py-3">
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">35%</p>
                                    <p class="text-xs text-slate-400 uppercase">Waste Reduction</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">40k+</p>
                                    <p class="text-xs text-slate-400 uppercase">Automated Tasks</p>
                                </div>
                            </div>
                            <p class="text-slate-400 mb-4 text-sm">
                                ACME needed a solution to detect equipment failures before they occurred. Our AI-driven platform provided the insight required...
                            </p>
                            <a href="#" class="text-indigo-400 font-semibold text-sm flex items-center">
                                Read the Full Story 
                                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </a>
                        </div>
                    </div>
                    <div class="group bg-slate-800 rounded-xl shadow-2xl overflow-hidden hover:shadow-indigo-500/30 transition duration-300 transform hover:-translate-y-1">
                        <div class="p-6">
                            <p class="text-sm font-semibold uppercase text-indigo-400 tracking-wider mb-2">Financial Services</p>
                            <h2 class="text-2xl font-bold mb-4 text-white group-hover:text-indigo-400 transition">
                                Globex: Accelerating compliance review time by 72 hours per audit.
                            </h2>
                            <div class="flex justify-between items-center my-4 border-t border-b border-slate-700 py-3">
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">72h</p>
                                    <p class="text-xs text-slate-400 uppercase">Time Saved/Audit</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">99.9%</p>
                                    <p class="text-xs text-slate-400 uppercase">Data Accuracy</p>
                                </div>
                            </div>
                            <p class="text-slate-400 mb-4 text-sm">
                                For a highly regulated firm like Globex, compliance is non-negotiable. Our platform streamlined their audit trail generation...
                            </p>
                            <a href="#" class="text-indigo-400 font-semibold text-sm flex items-center">
                                Read the Full Story 
                                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </a>
                        </div>
                    </div>
                    <div class="group bg-slate-800 rounded-xl shadow-2xl overflow-hidden hover:shadow-indigo-500/30 transition duration-300 transform hover:-translate-y-1">
                        <div class="p-6">
                            <p class="text-sm font-semibold uppercase text-indigo-400 tracking-wider mb-2">E-Commerce</p>
                            <h2 class="text-2xl font-bold mb-4 text-white group-hover:text-indigo-400 transition">
                                Waystar: Boosting customer retention by 15% through personalized workflows.
                            </h2>
                            <div class="flex justify-between items-center my-4 border-t border-b border-slate-700 py-3">
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">15%</p>
                                    <p class="text-xs text-slate-400 uppercase">Retention Increase</p>
                                </div>
                                <div class="text-center">
                                    <p class="text-3xl font-extrabold text-white">2.5X</p>
                                    <p class="text-xs text-slate-400 uppercase">ROI in 6 Months</p>
                                </div>
                            </div>
                            <p class="text-slate-400 mb-4 text-sm">
                                Waystar needed better insight into customer lifecycle triggers. Our platform connected marketing and product data for a unified view...
                            </p>
                            <a href="#" class="text-indigo-400 font-semibold text-sm flex items-center">
                                Read the Full Story 
                                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </a>
                        </div>
                    </div>
                    <div class="md:col-span-3 text-center p-12 mt-10 bg-slate-900 rounded-xl border border-slate-700">
                        <h3 class="text-3xl font-bold mb-3 text-white">Ready to be our next success story?</h3>
                        <p class="text-lg text-slate-400 mb-6">Learn how [Your Product Name] can deliver guaranteed, measurable ROI for your business.</p>
                        <a href="#demo" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl shadow-xl hover:shadow-indigo-500/50 nav-link">
                            Book a Free Strategy Session
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `,
    
    // 7. HELP CENTER PAGE
    'helpcenter': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16 max-w-3xl mx-auto">
                    <h1 class="text-5xl font-extrabold text-white mb-4">How Can We Help You Today?</h1>
                    <p class="text-xl text-slate-400">
                        Search our comprehensive knowledge base, tutorials, and technical documentation.
                    </p>
                    <div class="mt-8">
                        <div class="relative">
                            <input type="search" placeholder="Search the documentation (e.g., 'API setup' or 'billing')"
                                class="w-full py-4 pl-12 pr-4 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg">
                            <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                    </div>
                </header>
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300">
                        <h2 class="text-2xl font-bold mb-4 text-indigo-400">🚀 Getting Started</h2>
                        <p class="text-slate-400 mb-6">Setup guides, onboarding checklists, and first steps for new users.</p>
                        <ul class="space-y-3 text-slate-300 text-sm">
                            <li><a href="#" class="hover:text-indigo-400 transition block">Account Creation and Setup</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Importing Existing Data</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Navigating the Dashboard Interface</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Setting Up Team Permissions</a></li>
                            <li class="mt-2 text-indigo-500 font-semibold"><a href="#faq" class="nav-link">View all 12 articles &rarr;</a></li>
                        </ul>
                    </div>
                    <div class="bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300">
                        <h2 class="text-2xl font-bold mb-4 text-indigo-400">💡 Technical & API</h2>
                        <p class="text-slate-400 mb-6">Deep dives into the platform's API, custom scripting, and webhooks.</p>
                        <ul class="space-y-3 text-slate-300 text-sm">
                            <li><a href="#" class="hover:text-indigo-400 transition block">Full API Reference Documentation</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Configuring Webhooks for Real-Time Sync</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Custom Automation Scripting (Beta)</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Authentication and Security Tokens</a></li>
                            <li class="mt-2 text-indigo-500 font-semibold"><a href="#integrations" class="nav-link">View all 20 articles &rarr;</a></li>
                        </ul>
                    </div>
                    <div class="bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300">
                        <h2 class="text-2xl font-bold mb-4 text-indigo-400">💰 Billing & Admin</h2>
                        <p class="text-slate-400 mb-6">Managing subscriptions, invoices, payment methods, and user seats.</p>
                        <ul class="space-y-3 text-slate-300 text-sm">
                            <li><a href="#" class="hover:text-indigo-400 transition block">How to Upgrade/Downgrade Your Plan</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Finding and Downloading Invoices</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Updating Payment Information</a></li>
                            <li><a href="#" class="hover:text-indigo-400 transition block">Cancelling Your Subscription</a></li>
                            <li class="mt-2 text-indigo-500 font-semibold"><a href="#pricing" class="nav-link">View all 8 articles &rarr;</a></li>
                        </ul>
                    </div>
                    <div class="md:col-span-3 text-center mt-10 p-12 bg-slate-900 rounded-xl border border-indigo-500/50">
                        <h3 class="text-3xl font-bold mb-3 text-white">Need one-on-one help?</h3>
                        <p class="text-lg text-slate-400 mb-6">If you can't find an answer, our support team is available 24/7.</p>
                        <div class="flex justify-center space-x-4">
                            <a href="#contact" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl hover:bg-indigo-700 nav-link">
                                Submit a Support Ticket
                            </a>
                            <a href="#faq" class="bg-transparent border border-slate-500 text-slate-400 text-lg font-semibold py-3 px-8 rounded-xl hover:bg-slate-700 transition duration-300 nav-link">
                                Check FAQ
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,

    // 8. INTEGRATIONS PAGE
    'integrations': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16 max-w-4xl mx-auto">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Connect to Your Entire Ecosystem</h1>
                    <p class="text-xl text-slate-400">
                        Seamlessly integrate **[Your Product Name]** with over 300 business applications using our one-click connectors.
                    </p>
                </header>
                <div class="flex flex-col md:flex-row justify-between items-center mb-12 space-y-4 md:space-y-0">
                    <div class="relative w-full md:w-1/3">
                        <input type="search" placeholder="Search for an app (e.g., Slack, Salesforce)"
                            class="w-full py-3 pl-10 pr-4 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <div class="flex space-x-3 text-sm overflow-x-auto pb-2">
                        <button class="px-4 py-2 bg-indigo-600 text-white rounded-full font-medium whitespace-nowrap">All (287)</button>
                        <button class="px-4 py-2 bg-slate-800 text-slate-400 rounded-full font-medium hover:bg-slate-700 whitespace-nowrap">CRM (45)</button>
                        <button class="px-4 py-2 bg-slate-800 text-slate-400 rounded-full font-medium hover:bg-slate-700 whitespace-nowrap">Project Mgmt (32)</button>
                        <button class="px-4 py-2 bg-slate-800 text-slate-400 rounded-full font-medium hover:bg-slate-700 whitespace-nowrap">Communication (18)</button>
                    </div>
                </div>
                <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div class="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300 text-center">
                        <div class="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-blue-600">[SF]</div>
                        <h3 class="text-xl font-bold text-white mb-2">Salesforce</h3>
                        <p class="text-sm text-slate-400 mb-4">Sync customer and opportunity data in real-time.</p>
                        <span class="inline-block px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-900/40 rounded-full">CRM</span>
                        <a href="#" class="mt-4 block text-indigo-400 font-medium hover:text-indigo-300">View Setup Guide &rarr;</a>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300 text-center">
                        <div class="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-pink-600">[SL]</div>
                        <h3 class="text-xl font-bold text-white mb-2">Slack</h3>
                        <p class="text-sm text-slate-400 mb-4">Get instant notifications on workflow status changes.</p>
                        <span class="inline-block px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-900/40 rounded-full">Communication</span>
                        <a href="#" class="mt-4 block text-indigo-400 font-medium hover:text-indigo-300">View Setup Guide &rarr;</a>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300 text-center">
                        <div class="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-blue-800">[J]</div>
                        <h3 class="text-xl font-bold text-white mb-2">Jira</h3>
                        <p class="text-sm text-slate-400 mb-4">Automate issue creation and track project progress.</p>
                        <span class="inline-block px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-900/40 rounded-full">Project Mgmt</span>
                        <a href="#" class="mt-4 block text-indigo-400 font-medium hover:text-indigo-300">View Setup Guide &rarr;</a>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 hover:border-indigo-500 transition duration-300 text-center">
                        <div class="w-16 h-16 bg-white rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-yellow-600">[GD]</div>
                        <h3 class="text-xl font-bold text-white mb-2">Google Drive</h3>
                        <p class="text-sm text-slate-400 mb-4">Seamlessly access and manage documents across workflows.</p>
                        <span class="inline-block px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-900/40 rounded-full">Storage</span>
                        <a href="#" class="mt-4 block text-indigo-400 font-medium hover:text-indigo-300">View Setup Guide &rarr;</a>
                    </div>
                    <div class="lg:col-span-4 text-center p-12 mt-10 bg-slate-900 rounded-xl border border-slate-700">
                        <h3 class="text-3xl font-bold mb-3 text-white">Can't find the integration you need?</h3>
                        <p class="text-lg text-slate-400 mb-6">Our Enterprise tier includes custom integration builds and dedicated API support.</p>
                        <a href="#demo" class="bg-transparent border border-indigo-500 text-indigo-400 font-semibold py-3 px-8 rounded-xl hover:bg-indigo-500/10 transition duration-300 nav-link">
                            Contact Sales for Custom Integration
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `,

    // 9. PRIVACY POLICY PAGE (Legal Placeholder)
    'privacy': `
        <section class="py-20 lg:py-32">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-12">
                    <h1 class="text-5xl font-extrabold text-white mb-3">Privacy Policy</h1>
                    <p class="text-lg text-red-400 font-bold border border-red-400 inline-block p-2 rounded">
                        **EXAMPLE TEXT ONLY - CONSULT LEGAL COUNSEL BEFORE USE**
                    </p>
                    <p class="text-md text-slate-500 mt-4">Last Updated: November 5, 2025</p>
                </header>
                <section class="space-y-8 text-slate-300">
                    <div>
                        <h2 class="text-2xl font-bold mb-3 text-indigo-400">1. Information We Collect</h2>
                        <p>We collect personal data to provide and improve our Service to you. The types of personal data we collect include **Account Data** (Name, Email, Password Hash) and **Usage Data** (IP address, browser type, pages visited).</p>
                        <ul class="list-disc list-inside ml-4 mt-3 text-slate-400">
                            <li>**Directly Provided Data:** Information you give us when signing up or using our support.</li>
                            <li>**Automatically Collected Data:** Data gathered via cookies and tracking technologies to monitor usage patterns.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 class="text-2xl font-bold mb-3 text-indigo-400">2. How We Use Your Information</h2>
                        <p>The collected data is used for:</p>
                        <ul class="list-disc list-inside ml-4 mt-3 text-slate-400">
                            <li>Service provision and maintenance.</li>
                            <li>Improving, personalizing, and expanding our Service.</li>
                            <li>Processing your transactions and managing your account.</li>
                        </ul>
                    </div>
                    <blockquote class="p-4 border-l-4 border-red-500 bg-red-900/20 text-red-300">
                        **Disclaimer:** The above points are for illustrative demonstration only. A full legal policy will require specific terms based on your product, jurisdiction, and legal team's advice.
                    </blockquote>
                </section>
            </div>
        </section>
    `,

    // 10. ABOUT US PAGE
    'about': `
        <section class="py-20 lg:py-32">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Built by Engineers, Powered by Vision.</h1>
                    <p class="text-xl text-indigo-400">Our mission is to eliminate operational friction and unleash human potential.</p>
                </header>
                
                <div class="space-y-12 text-slate-300">
                    <div>
                        <h2 class="text-3xl font-bold mb-4">Our Story: From Code to Industry Standard</h2>
                        <p class="text-lg mb-4 text-slate-400">Founded in 2020 by a small team of enterprise architects frustrated by inefficient legacy systems, [Your Product Name] started as a passion project to simplify complex data workflows. Today, we are a global company serving thousands of clients, but our core mission—**to make automation truly intelligent**—remains unchanged.</p>
                    </div>
                    
                    <div>
                        <h2 class="text-3xl font-bold mb-6">Our Core Values</h2>
                        <ul class="grid md:grid-cols-3 gap-6 text-center">
                            <li class="p-4 bg-slate-800 rounded-lg border-t-2 border-indigo-500">
                                <p class="text-2xl font-semibold text-white">Transparency</p>
                                <p class="text-sm text-slate-400">Open communication in all client and employee dealings.</p>
                            </li>
                            <li class="p-4 bg-slate-800 rounded-lg border-t-2 border-indigo-500">
                                <p class="text-2xl font-semibold text-white">Precision</p>
                                <p class="text-sm text-slate-400">Commitment to 99.9% data accuracy and reliability.</p>
                            </li>
                            <li class="p-4 bg-slate-800 rounded-lg border-t-2 border-indigo-500">
                                <p class="text-2xl font-semibold text-white">Innovation</p>
                                <p class="text-sm text-slate-400">Relentlessly pursuing the next generation of predictive AI.</p>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="pt-6 border-t border-slate-700">
                        <h2 class="text-3xl font-bold mb-6">Meet the Leadership Team</h2>
                        <div class="grid sm:grid-cols-2 gap-8">
                            <div class="flex items-center space-x-4">
                                <div class="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center text-lg font-bold">JD</div>
                                <div>
                                    <p class="text-xl font-semibold text-white">Jane Doe</p>
                                    <p class="text-indigo-400">CEO & Founder</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-4">
                                <div class="w-16 h-16 bg-indigo-700 rounded-full flex items-center justify-center text-lg font-bold">AR</div>
                                <div>
                                    <p class="text-xl font-semibold text-white">Alex Rodriguez</p>
                                    <p class="text-indigo-400">CTO & Head of Engineering</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,

    // 11. BLOG / RESOURCES PAGE
    'blog': `
        <section class="py-20 lg:py-32">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">The Automation Hub.</h1>
                    <p class="text-xl text-slate-400 max-w-3xl mx-auto">Insights, guides, and strategic content from the leaders in enterprise workflow and predictive AI.</p>
                </header>
                
                <div class="grid md:grid-cols-3 gap-10">
                    <div class="bg-slate-800 rounded-xl overflow-hidden shadow-xl">
                        <div class="p-6">
                            <p class="text-sm text-indigo-400 font-semibold mb-2">AI Strategy</p>
                            <h3 class="text-xl font-bold text-white mb-3">5 Ways Predictive Models Will Change Q4 Planning.</h3>
                            <p class="text-slate-400 text-sm mb-4">A deep dive into integrating automated forecasting into your budget cycles.</p>
                            <span class="text-xs text-slate-500">30 min read · Oct 28, 2025</span>
                        </div>
                    </div>
                    <div class="bg-slate-800 rounded-xl overflow-hidden shadow-xl">
                        <div class="p-6">
                            <p class="text-sm text-indigo-400 font-semibold mb-2">Tutorials</p>
                            <h3 class="text-xl font-bold text-white mb-3">Quick Guide: Setting up your first 3-step automation.</h3>
                            <p class="text-slate-400 text-sm mb-4">Step-by-step instructions to get immediate value from the platform.</p>
                            <span class="text-xs text-slate-500">10 min read · Oct 20, 2025</span>
                        </div>
                    </div>
                    <div class="bg-slate-800 rounded-xl overflow-hidden shadow-xl">
                        <div class="p-6">
                            <p class="text-sm text-indigo-400 font-semibold mb-2">Engineering</p>
                            <h3 class="text-xl font-bold text-white mb-3">Scaling Webhooks: Lessons from our 10 Million RPS day.</h3>
                            <p class="text-slate-400 text-sm mb-4">Technical challenges and solutions for high-volume data processing.</p>
                            <span class="text-xs text-slate-500">45 min read · Oct 15, 2025</span>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-20">
                    <h2 class="text-3xl font-bold mb-4">Subscribe for Weekly Insights</h2>
                    <form onsubmit="alert('Subscription simulated.'); return false;" class="max-w-md mx-auto flex space-x-3">
                        <input type="email" placeholder="Enter your work email" required class="flex-grow py-3 px-4 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-indigo-500 focus:border-indigo-500">
                        <button type="submit" class="btn-primary py-3 px-6 rounded-lg font-semibold">Subscribe</button>
                    </form>
                </div>
            </div>
        </section>
    `,

    // 12. CONTACT US PAGE
    'contact': `
        <section class="py-20 lg:py-32">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
                <div>
                    <h1 class="text-4xl font-extrabold text-white mb-4">Get in Touch.</h1>
                    <p class="text-lg text-slate-400 mb-8">We're here to answer your questions, demo our platform, and discuss partnership opportunities.</p>
                    
                    <div class="space-y-6">
                        <div class="flex items-start space-x-4">
                            <svg class="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 4v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path></svg>
                            <div>
                                <p class="font-semibold text-white">Sales & General Inquiries</p>
                                <p class="text-slate-400">sales@[yourproduct].ai</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4">
                            <svg class="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                            <div>
                                <p class="font-semibold text-white">Technical Support</p>
                                <p class="text-slate-400">Visit our <a href="#helpcenter" class="text-indigo-400 hover:underline nav-link">Help Center</a> or submit a ticket.</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4">
                            <svg class="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <div>
                                <p class="font-semibold text-white">Global Headquarters</p>
                                <p class="text-slate-400">123 Automation Drive, San Francisco, CA 94105</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700">
                    <h2 class="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                    <form class="space-y-4" onsubmit="alert('Contact form submission simulated. Thank you!'); return false;">
                        <div>
                            <label for="name" class="block text-sm font-medium text-slate-300">Full Name</label>
                            <input type="text" id="name" name="name" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                        </div>
                        <div>
                            <label for="email" class="block text-sm font-medium text-slate-300">Work Email</label>
                            <input type="email" id="email" name="email" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                        </div>
                        <div>
                            <label for="message" class="block text-sm font-medium text-slate-300">Message</label>
                            <textarea id="message" name="message" rows="4" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white"></textarea>
                        </div>
                        <button type="submit" class="w-full btn-primary py-3 px-4 rounded-md font-semibold">Submit Inquiry</button>
                    </form>
                </div>
            </div>
        </section>
    `,

    // 13. FAQ (Frequently Asked Questions) PAGE
    'faq': `
        <section class="py-20 lg:py-32">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Common Questions, Instant Answers.</h1>
                    <p class="text-xl text-slate-400">Everything you need to know about billing, features, and technical requirements.</p>
                </header>
                
                <div class="space-y-6">
                    <div class="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 class="text-xl font-bold text-white mb-2">What happens when my free trial ends?</h3>
                        <p class="text-slate-400">Your account will automatically be suspended. We do not require a credit card up front, so you will **not** be automatically charged. To continue using the service, you must select a paid plan on the <a href="#pricing" class="text-indigo-400 hover:underline nav-link">Pricing page</a> before the trial expires.</p>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 class="text-xl font-bold text-white mb-2">Is the API included in the Pro plan?</h3>
                        <p class="text-slate-400">Yes, the full **REST API access** is unlocked for all Pro and Enterprise subscribers. The Basic plan includes limited read-only API access for reporting purposes only. Full documentation is available in the <a href="#helpcenter" class="text-indigo-400 hover:underline nav-link">Help Center</a>.</p>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 class="text-xl font-bold text-white mb-2">What browser versions are supported?</h3>
                        <p class="text-slate-400">We officially support the latest two major versions of Chrome, Firefox, Edge, and Safari. Our platform is built on modern web standards and is not optimized for Internet Explorer.</p>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <h3 class="text-xl font-bold text-white mb-2">Where is my data hosted, and is it secure?</h3>
                        <p class="text-slate-400">All data is hosted on **AWS (us-east-1)** with redundant backups. We are SOC 2 compliant, use **256-bit AES encryption** for data at rest, and TLS 1.3 for data in transit. See the <a href="#security" class="text-indigo-400 hover:underline nav-link">Security page</a> for full details.</p>
                    </div>
                </div>
                
                <div class="text-center mt-16">
                    <h2 class="text-3xl font-bold mb-4">Still have questions?</h2>
                    <a href="#contact" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl shadow-xl hover:shadow-indigo-500/50 nav-link">
                        Contact Support
                    </a>
                </div>
            </div>
        </section>
    `,
    
    // 14. COMPETITOR COMPARISON PAGE
    'comparison': `
        <section class="py-20 lg:py-32">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">
                        <span class="text-indigo-400">[Your Product Name]</span> vs. The Competition
                    </h1>
                    <p class="text-xl text-slate-400 max-w-3xl mx-auto">
                        We offer superior performance, better security, and true predictive AI at a competitive price point.
                    </p>
                </header>
                
                <div class="bg-slate-800 rounded-xl overflow-hidden shadow-2xl border border-slate-700">
                    <table class="min-w-full divide-y divide-slate-700">
                        <thead class="bg-slate-700">
                            <tr>
                                <th scope="col" class="py-4 px-6 text-left text-sm font-bold text-white uppercase tracking-wider">Feature</th>
                                <th scope="col" class="py-4 px-6 text-center text-sm font-bold text-indigo-400 uppercase tracking-wider">[Your Product Name]</th>
                                <th scope="col" class="py-4 px-6 text-center text-sm font-bold text-slate-400 uppercase tracking-wider">Competitor A</th>
                                <th scope="col" class="py-4 px-6 text-center text-sm font-bold text-slate-400 uppercase tracking-wider">Competitor B</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-700">
                            <tr class="hover:bg-slate-700/50">
                                <td class="py-4 px-6 text-sm font-medium text-white">**True Predictive AI Routing**</td>
                                <td class="py-4 px-6 text-center text-indigo-400 text-lg font-bold">✅</td>
                                <td class="py-4 px-6 text-center text-red-400 text-lg font-bold">❌</td>
                                <td class="py-4 px-6 text-center text-yellow-400 text-lg font-bold">🟡</td>
                            </tr>
                            <tr class="hover:bg-slate-700/50">
                                <td class="py-4 px-6 text-sm font-medium text-white">SOC 2 Type II Compliance</td>
                                <td class="py-4 px-6 text-center text-indigo-400 text-lg font-bold">✅</td>
                                <td class="py-4 px-6 text-center text-yellow-400 text-lg font-bold">🟡</td>
                                <td class="py-4 px-6 text-center text-red-400 text-lg font-bold">❌</td>
                            </tr>
                            <tr class="hover:bg-slate-700/50">
                                <td class="py-4 px-6 text-sm font-medium text-white">Unlimited Integrations (Pro plan)</td>
                                <td class="py-4 px-6 text-center text-indigo-400 text-lg font-bold">✅</td>
                                <td class="py-4 px-6 text-center text-red-400 text-lg font-bold">❌</td>
                                <td class="py-4 px-6 text-center text-indigo-400 text-lg font-bold">✅</td>
                            </tr>
                            <tr class="hover:bg-slate-700/50">
                                <td class="py-4 px-6 text-sm font-medium text-white">Dedicated Enterprise Support (SLA)</td>
                                <td class="py-4 px-6 text-center text-indigo-400 text-lg font-bold">✅</td>
                                <td class="py-4 px-6 text-center text-red-400 text-lg font-bold">❌</td>
                                <td class="py-4 px-6 text-center text-red-400 text-lg font-bold">❌</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div class="text-center mt-16">
                    <h2 class="text-3xl font-bold mb-4">See the difference in action.</h2>
                    <a href="#demo" class="btn-primary text-lg font-semibold py-3 px-8 rounded-xl shadow-xl hover:shadow-indigo-500/50 nav-link">
                        Book a Demo Today
                    </a>
                </div>
            </div>
        </section>
    `,

    // 15. DEMO / BOOK A DEMO PAGE
    'demo': `
        <section class="min-h-screen py-20 flex items-center justify-center">
            <div class="max-w-3xl w-full px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-10">
                    <p class="text-indigo-400 text-lg font-semibold mb-2">Enterprise Solutions</p>
                    <h1 class="text-5xl font-extrabold text-white mb-4">Schedule Your Live Platform Demo</h1>
                    <p class="text-xl text-slate-400 max-w-2xl mx-auto">
                        A dedicated specialist will show you how to solve your specific workflow challenges in a personalized 30-minute session.
                    </p>
                </div>
                
                <div class="bg-slate-800 p-10 rounded-xl shadow-2xl border border-slate-700">
                    <form class="space-y-6" onsubmit="alert('Demo request simulated. A sales rep will contact you shortly!'); return false;">
                        <div class="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label for="first-name" class="block text-sm font-medium text-slate-300">First Name</label>
                                <input type="text" id="first-name" name="first-name" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                            </div>
                            <div>
                                <label for="last-name" class="block text-sm font-medium text-slate-300">Last Name</label>
                                <input type="text" id="last-name" name="last-name" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                            </div>
                        </div>
                        <div>
                            <label for="work-email-demo" class="block text-sm font-medium text-slate-300">Work Email</label>
                            <input type="email" id="work-email-demo" name="work-email-demo" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                        </div>
                        <div>
                            <label for="company" class="block text-sm font-medium text-slate-300">Company Name</label>
                            <input type="text" id="company" name="company" required class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                        </div>
                        <div>
                            <label for="employees" class="block text-sm font-medium text-slate-300">Number of Employees</label>
                            <select id="employees" name="employees" class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white">
                                <option class="bg-slate-900" value="1-50">1-50</option>
                                <option class="bg-slate-900" value="51-500">51-500</option>
                                <option class="bg-slate-900" value="500+">500+</option>
                            </select>
                        </div>
                        <div>
                            <label for="interest" class="block text-sm font-medium text-slate-300">Primary Area of Interest</label>
                            <textarea id="interest" name="interest" rows="3" class="mt-1 block w-full py-3 px-4 border border-slate-700 rounded-md text-white"></textarea>
                        </div>
                        <button type="submit" class="w-full btn-primary py-3 px-4 rounded-md font-semibold text-lg">Request Demo</button>
                    </form>
                </div>
            </div>
        </section>
    `,

    // 16. TERMS OF SERVICE (ToS) PAGE
    'tos': `
        <section class="py-20 lg:py-32">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-12">
                    <h1 class="text-5xl font-extrabold text-white mb-3">Terms of Service (ToS)</h1>
                    <p class="text-lg text-red-400 font-bold border border-red-400 inline-block p-2 rounded">
                        **EXAMPLE TEXT ONLY - CONSULT LEGAL COUNSEL BEFORE USE**
                    </p>
                    <p class="text-md text-slate-500 mt-4">Effective Date: October 1, 2025</p>
                </header>
                <section class="space-y-8 text-slate-300">
                    <div>
                        <h2 class="text-2xl font-bold mb-3 text-indigo-400">1. Acceptance of Terms</h2>
                        <p>By accessing and using the Service, you accept and agree to be bound by the terms and provisions of this agreement. These terms apply to all users of the site and the Service. If you disagree with any part of the terms, then you may not access the Service.</p>
                    </div>
                    <div>
                        <h2 class="text-2xl font-bold mb-3 text-indigo-400">2. User Accounts</h2>
                        <p>When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account. You are responsible for safeguarding the password that you use to access the Service.</p>
                    </div>
                    <div>
                        <h2 class="text-2xl font-bold mb-3 text-indigo-400">3. Termination</h2>
                        <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.</p>
                    </div>
                    <blockquote class="p-4 border-l-4 border-red-500 bg-red-900/20 text-red-300">
                        **Disclaimer:** This sample text provides a framework. A comprehensive ToS must address jurisdiction, liability limits, subscription rules, intellectual property rights, and governing law based on your specific business needs.
                    </blockquote>
                </section>
            </div>
        </section>
    `,
    
    // 17. SECURITY PAGE
    'security': `
        <section class="py-20 lg:py-32">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <header class="text-center mb-16">
                    <h1 class="text-5xl font-extrabold text-white mb-4">Enterprise-Grade Security & Compliance</h1>
                    <p class="text-xl text-indigo-400 max-w-3xl mx-auto">Your data integrity and privacy are our top priority. We build trust through transparency and certified compliance.</p>
                </header>
                
                <div class="grid md:grid-cols-2 gap-10">
                    <div class="bg-slate-800 p-6 rounded-xl border border-indigo-500">
                        <h3 class="text-2xl font-bold text-white mb-4">Data Protection</h3>
                        <ul class="space-y-3 text-slate-400">
                            <li class="flex items-start space-x-2">
                                <span class="text-indigo-400 font-bold flex-shrink-0">Encryption:</span>
                                <span>Data at rest secured with **AES-256** standard. Data in transit protected by **TLS 1.3**.</span>
                            </li>
                            <li class="flex items-start space-x-2">
                                <span class="text-indigo-400 font-bold flex-shrink-0">Hosting:</span>
                                <span>Tier 3+ certified data centers (AWS), geographically redundant backups.</span>
                            </li>
                            <li class="flex items-start space-x-2">
                                <span class="text-indigo-400 font-bold flex-shrink-0">Access:</span>
                                <span>Strict **least-privilege** access control for all internal systems.</span>
                            </li>
                        </ul>
                    </div>
                    <div class="bg-slate-800 p-6 rounded-xl border border-indigo-500">
                        <h3 class="text-2xl font-bold text-white mb-4">Certifications & Compliance</h3>
                        <div class="space-y-4">
                            <p class="text-white font-semibold">SOC 2 Type II</p>
                            <div class="w-full bg-slate-700 rounded-full h-2.5">
                                <div class="bg-indigo-500 h-2.5 rounded-full" style="width: 100%"></div>
                            </div>
                            <p class="text-white font-semibold">GDPR Ready</p>
                            <div class="w-full bg-slate-700 rounded-full h-2.5">
                                <div class="bg-indigo-500 h-2.5 rounded-full" style="width: 100%"></div>
                            </div>
                            <p class="text-sm text-slate-400 pt-2">Annual penetration testing conducted by third-party security firm.</p>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-16">
                    <a href="#contact" class="text-indigo-400 font-semibold text-lg hover:text-indigo-300 nav-link">
                        Request our full Security Whitepaper &rarr;
                    </a>
                </div>
            </div>
        </section>
    `,

    // 18. PLACEHOLDER (Only used if a link is incorrectly formatted)
    'placeholder': (pageName) => `
        <section class="min-h-screen py-32 flex items-center justify-center">
            <div class="text-center p-10 bg-slate-800 rounded-xl shadow-2xl max-w-2xl">
                <p class="text-indigo-400 text-6xl mb-4">⚠️</p>
                <h1 class="text-4xl font-extrabold text-white mb-3">Error: Page Not Found</h1>
                <p class="text-xl text-slate-400 mb-6">The requested page (${pageName.toUpperCase().replace('-', ' ')}) could not be loaded. Please check the URL hash.</p>
                <a href="#home" class="text-indigo-400 font-semibold hover:text-indigo-300 nav-link">Return to Homepage &rarr;</a>
            </div>
        </section>
    `,
};


// --- 2. DYNAMIC LOADING LOGIC ---

// This function loads the content into the <main> container
function loadPage(pageKey) {
    const container = document.getElementById('content-container');
    let content;

    if (pageContent[pageKey]) {
        content = pageContent[pageKey];
    } else {
        // Fallback for unexpected keys
        content = pageContent['placeholder'](pageKey);
    }

    container.innerHTML = content;
    window.scrollTo(0, 0); // Scroll to top on page change
}


// --- 3. INITIALIZATION AND EVENT HANDLERS ---

// Mobile Menu Toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
});

// Universal Navigation Handler
// Uses event delegation to handle clicks on all links with the 'nav-link' class
document.addEventListener('click', function(event) {
    // Check if the clicked element (or its parent) is a link with the nav-link class
    const link = event.target.closest('.nav-link');
    if (link) {
        event.preventDefault(); // Stop default navigation
        const hash = link.getAttribute('href').substring(1);
        if (hash) {
            // Update URL hash without causing a full page reload
            window.location.hash = hash;
        }
    }
});


// Initial page load based on URL hash or default to home
function initApp() {
    const hash = window.location.hash.substring(1);
    loadPage(hash || 'home');
}

// Handle browser back/forward buttons (hash change)
window.onhashchange = function() {
    const newHash = window.location.hash.substring(1);
    loadPage(newHash || 'home');
};

// Start the application after the DOM is fully loaded
document.addEventListener('DOMContentLoaded', initApp);
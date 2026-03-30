export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="w-48 mb-4">
            <img src="/logo.png" alt="Brain Tuner by Roots" className="w-full h-auto object-contain" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm leading-relaxed">
            Dedicated to transforming architectural career consulting through
            precision psychological tuning and deep industry expertise. Helping
            you design your future.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-lg">call</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <p className="font-headline font-bold text-blue-900 dark:text-blue-400 uppercase text-xs tracking-widest">
              Company
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-900 text-sm font-medium hover:underline transition-all"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-900 text-sm font-medium hover:underline transition-all"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-900 text-sm font-medium hover:underline transition-all"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <p className="font-headline font-bold text-blue-900 dark:text-blue-400 uppercase text-xs tracking-widest">
              Legal
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-900 text-sm font-medium hover:underline transition-all"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-900 text-sm font-medium hover:underline transition-all"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-green-700 dark:text-green-400 font-bold text-sm hover:underline transition-all"
                >
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 pt-12 mt-12 border-t border-slate-200 dark:border-slate-800 text-center">
        <p className="text-slate-400 dark:text-slate-500 text-xs">
          © {new Date().getFullYear()} Brain Tuner by Roots. Architectural Career
          Consulting.
        </p>
      </div>
    </footer>
  );
}

export function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2">
          <span className="text-xl font-black text-slate-900 tracking-tight">Career Copilot</span>
          <p className="text-sm text-on-surface-variant">© 2024 AI Career Architect. All rights reserved.</p>
        </div>
        <div className="flex gap-8">
          <a className="text-sm font-medium hover:text-secondary transition-colors" href="#">Privacy Policy</a>
          <a className="text-sm font-medium hover:text-secondary transition-colors" href="#">Terms of Service</a>
          <a className="text-sm font-medium hover:text-secondary transition-colors" href="#">Cookie Settings</a>
        </div>
        <div className="flex gap-4">
          <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-xl">share</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

function Header() {
    const user = Storage.getCurrentUser();
    
    const handleLogout = () => {
        Storage.clearCurrentUser();
        window.location.href = 'index.html';
    };

    const isActive = (path) => window.location.pathname.includes(path);

    return (
        <header className="glass-header">
            <div className="max-w-4xl mx-auto px-4 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.href = 'index.html'}>
                    <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-dark)] rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
                        <div className="icon-graduation-cap text-xl"></div>
                    </div>
                    <div>
                        <span className="font-bold text-2xl text-[var(--primary-dark)] hidden sm:block leading-none">KuisPintar</span>
                        <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase hidden sm:block">Sekolah</span>
                    </div>
                </div>

                <nav className="flex items-center gap-3">
                    {user && (
                        <>
                            <div className="hidden sm:flex flex-col items-end mr-2">
                                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Halo, Pelajar</span>
                                <span className="font-bold text-[var(--primary-dark)] text-lg leading-none">{user}</span>
                            </div>
                            <div className="h-8 w-px bg-gray-200 mx-1 hidden sm:block"></div>
                            <button 
                                onClick={() => window.location.href = 'dashboard.html'}
                                className={`p-2.5 rounded-xl transition-all duration-200 ${isActive('dashboard') ? 'bg-amber-100 text-amber-600 shadow-inner' : 'hover:bg-gray-100 text-gray-500 hover:text-[var(--primary-color)]'}`}
                                title="Peringkat"
                            >
                                <div className="icon-trophy text-xl"></div>
                            </button>
                            <button 
                                onClick={handleLogout}
                                className="p-2.5 rounded-xl hover:bg-red-50 hover:text-red-500 text-gray-400 transition-all duration-200"
                                title="Keluar"
                            >
                                <div className="icon-log-out text-xl"></div>
                            </button>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
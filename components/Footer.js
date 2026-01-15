function Footer() {
    return (
        <React.Fragment>
            <footer className="py-8 text-center mt-auto relative z-10">
                <div className="border-t border-gray-200/50 w-full max-w-xs mx-auto mb-4"></div>
                <p className="text-gray-400 text-sm font-medium">
                    © 2026 Kuis Pintar Sekolah
                </p>
                <p className="text-xs text-indigo-300 mt-1 font-bold tracking-wide">
                    Created by <span className="text-indigo-400">Binndev</span>
                </p>
            </footer>

            {/* Floating WhatsApp Button */}
            <a 
                href="https://whatsapp.com/channel/0029VazV2FbKQuJRmkoqfq0p" 
                target="_blank" 
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-200 transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 group animate-pop-in"
                title="Gabung Channel Update"
            >
                <div className="icon-message-circle text-2xl group-hover:animate-pulse"></div>
                <span className="absolute right-full mr-3 bg-white text-gray-700 px-3 py-1 rounded-lg text-xs font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Info Update
                </span>
            </a>
        </React.Fragment>
    );
}
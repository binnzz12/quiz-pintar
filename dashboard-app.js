// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function DashboardApp() {
    const [rankings, setRankings] = React.useState([]);

    React.useEffect(() => {
        setRankings(Storage.getRankings());
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}d`;
    };

    const getRankStyle = (index) => {
        if (index === 0) return 'bg-yellow-400 text-white';
        if (index === 1) return 'bg-gray-300 text-gray-700';
        if (index === 2) return 'bg-amber-600 text-white';
        return 'bg-indigo-50 text-[var(--primary-color)]';
    };

    const getRankIcon = (index) => {
        if (index === 0) return 'icon-crown';
        if (index === 1) return 'icon-medal';
        if (index === 2) return 'icon-medal';
        return 'icon-star'; // generic icon for others
    };

    return (
        <div className="min-h-screen flex flex-col" data-name="dashboard" data-file="dashboard-app.js">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full p-4">
                <div className="text-center mb-8 mt-4">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Papan Peringkat Juara</h1>
                    <p className="text-gray-500">Siapa yang paling pintar dan cepat?</p>
                </div>

                <div className="card p-0 overflow-hidden">
                    <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex justify-between items-center text-sm font-bold text-indigo-900 uppercase tracking-wider">
                        <div className="pl-4">Peringkat & Nama</div>
                        <div className="flex gap-8 pr-4">
                            <span className="w-20 text-center">Skor</span>
                            <span className="w-20 text-center">Waktu</span>
                        </div>
                    </div>
                    
                    <div className="divide-y divide-gray-100">
                        {rankings.length === 0 ? (
                            <div className="p-12 text-center text-gray-400 animate-fade-in-up">
                                <div className="icon-clipboard-x text-5xl mx-auto mb-4 opacity-50"></div>
                                <p>Belum ada data peringkat.</p>
                                <a href="index.html" className="text-[var(--primary-color)] font-bold hover:underline mt-2 inline-block">Jadilah yang pertama!</a>
                            </div>
                        ) : (
                            rankings.map((rank, index) => (
                                <div 
                                    key={index} 
                                    className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors animate-slide-up-fade"
                                    style={{animationDelay: `${index * 100}ms`}}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold shadow-sm ${getRankStyle(index)}`}>
                                            {index < 3 ? <div className={getRankIcon(index)}></div> : index + 1}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-800 text-lg">{rank.user}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                {rank.subjectName && (
                                                    <span className="text-[10px] uppercase font-bold bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                                                        {rank.subjectName}
                                                    </span>
                                                )}
                                                <p className="text-xs text-gray-400">{new Date(rank.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-8">
                                        <div className="w-20 text-center">
                                            <span className="font-bold text-[var(--primary-color)] text-xl">{rank.score}</span>
                                            <span className="text-xs text-gray-400 block">/ {rank.totalQuestions}</span>
                                        </div>
                                        <div className="w-20 text-center flex flex-col justify-center">
                                            <span className="font-bold text-green-600">{formatTime(rank.durationSeconds)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <DashboardApp />
    </ErrorBoundary>
);
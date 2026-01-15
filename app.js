// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Terjadi Kesalahan</h1>
            <p className="text-gray-600 mb-4">Maaf, terjadi kesalahan tak terduga.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function LoginApp() {
    const [name, setName] = React.useState('');
    const [error, setError] = React.useState('');

    React.useEffect(() => {
        // If already logged in, redirect to subjects selection
        if (Storage.getCurrentUser()) {
            window.location.href = 'subjects.html';
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Silakan masukkan namamu dulu ya!');
            return;
        }
        Storage.setCurrentUser(name.trim());
        window.location.href = 'subjects.html';
    };

    return (
        <div className="min-h-screen flex flex-col" data-name="login-page" data-file="app.js">
            <div className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="text-center mb-10 animate-fade-in-up">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-dark)] text-white rounded-3xl shadow-2xl shadow-indigo-200 mb-6 rotate-3 hover:rotate-6 transition-transform duration-300 cursor-pointer animate-float">
                        <div className="icon-book-open text-5xl"></div>
                    </div>
                    <h1 className="text-5xl font-black text-gray-800 tracking-tight mb-2 animate-pop-in delay-100">Kuis<span className="text-[var(--primary-color)]">Pintar</span></h1>
                    <p className="text-xl text-gray-500 font-medium animate-slide-up delay-200">Belajar Sambil Bermain!</p>
                </div>

                <div className="card w-full max-w-md p-8 backdrop-blur-md animate-slide-up delay-300">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-2 uppercase tracking-wide ml-1">Siapa namamu?</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300 group-focus-within:text-[var(--primary-color)] transition-colors">
                                    <div className="icon-user text-xl"></div>
                                </div>
                                <input
                                    type="text"
                                    className="input-field pl-12"
                                    placeholder="Tulis nama panggilanmu..."
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        setError('');
                                    }}
                                />
                            </div>
                            {error && <p className="text-rose-500 text-sm mt-2 flex items-center gap-1 font-medium animate-pulse"><span className="icon-circle-alert w-4 h-4"></span> {error}</p>}
                        </div>

                        <button type="submit" className="btn btn-primary w-full text-lg py-4 shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 hover:-translate-y-1">
                            Mulai Petualangan
                            <div className="icon-rocket"></div>
                        </button>
                    </form>
                </div>
                
                <div className="mt-10 text-center">
                    <a href="dashboard.html" className="text-gray-400 font-bold hover:text-[var(--primary-color)] transition-colors flex items-center gap-2 justify-center py-2 px-4 rounded-xl hover:bg-white/50">
                        <div className="icon-trophy"></div>
                        Lihat Papan Peringkat
                    </a>
                </div>
            </div>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <LoginApp />
  </ErrorBoundary>
);
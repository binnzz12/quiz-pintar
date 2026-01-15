// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function SubjectsApp() {
    const [user, setUser] = React.useState('');

    React.useEffect(() => {
        const currentUser = Storage.getCurrentUser();
        if (!currentUser) {
            window.location.href = 'index.html';
        }
        setUser(currentUser);
    }, []);

    const handleSubjectSelect = (subjectId) => {
        Storage.setCurrentSubject(subjectId);
        window.location.href = 'quiz.html';
    };

    return (
        <div className="min-h-screen flex flex-col" data-name="subjects-page" data-file="subjects-app.js">
            <Header />
            <main className="flex-1 max-w-4xl mx-auto w-full p-4">
                <div className="text-center mb-10 mt-6 animate-fade-in-up">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Mau Belajar Apa Hari Ini?</h1>
                    <p className="text-gray-500 text-lg">Pilih topik yang kamu sukai ya, {user}!</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {SUBJECTS.map((subject, index) => (
                        <div 
                            key={subject.id} 
                            className={`card p-6 flex items-center gap-6 group animate-fade-in-up animate-stagger-${index + 1}`}
                            style={{animationDelay: `${index * 150}ms`}}
                            onClick={() => handleSubjectSelect(subject.id)}
                        >
                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-md ${subject.color} text-white transition-transform group-hover:scale-110 duration-300`}>
                                <div className={`${subject.icon} text-4xl`}></div>
                            </div>
                            <div>
                                <h3 className={`text-2xl font-bold mb-1 ${subject.textColor}`}>{subject.name}</h3>
                                <p className="text-gray-500 font-medium">{subject.description}</p>
                                <div className="mt-3 flex items-center text-sm font-bold text-gray-400 group-hover:text-[var(--primary-color)] transition-colors">
                                    Mulai Kuis <div className="icon-arrow-right ml-1 w-4 h-4"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <SubjectsApp />
    </ErrorBoundary>
);
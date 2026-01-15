// Reuse ErrorBoundary
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error); }
  render() { if (this.state.hasError) return <div>Error...</div>; return this.props.children; }
}

function QuizApp() {
    const [questions, setQuestions] = React.useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
    const [selectedOption, setSelectedOption] = React.useState(null);
    const [score, setScore] = React.useState(0);
    const [isFinished, setIsFinished] = React.useState(false);
    const [startTime, setStartTime] = React.useState(Date.now());
    const [duration, setDuration] = React.useState(0);
    const [user, setUser] = React.useState('');
    const [subject, setSubject] = React.useState(null);

    React.useEffect(() => {
        const currentUser = Storage.getCurrentUser();
        const currentSubjectId = Storage.getCurrentSubject();
        
        if (!currentUser) {
            window.location.href = 'index.html';
            return;
        }

        if (!currentSubjectId) {
            // If no subject selected, go back to selection
            window.location.href = 'subjects.html';
            return;
        }

        // Use new randomizer function
        const randomQuestions = getQuestions(currentSubjectId, 10);
        
        if (randomQuestions.length === 0) {
             window.location.href = 'subjects.html';
             return;
        }

        setUser(currentUser);
        setQuestions(randomQuestions);
        setSubject(SUBJECTS.find(s => s.id === currentSubjectId));
        setStartTime(Date.now());
    }, []);

    // Timer effect
    React.useEffect(() => {
        if (isFinished || questions.length === 0) return;
        
        const interval = setInterval(() => {
            const now = Date.now();
            setDuration(Math.floor((now - startTime) / 1000));
        }, 1000);
        
        return () => clearInterval(interval);
    }, [startTime, isFinished, questions.length]);

    const handleOptionSelect = (index) => {
        setSelectedOption(index);
    };

    const handleNext = () => {
        const currentQuestion = questions[currentQuestionIndex];
        let newScore = score;
        if (selectedOption === currentQuestion.correctAnswer) {
            newScore = score + 1;
            setScore(newScore);
        }

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            // Finish
            setIsFinished(true);
            const finalDuration = Math.floor((Date.now() - startTime) / 1000);
            Storage.saveResult(user, subject.id, subject.name, newScore, questions.length, finalDuration);
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (questions.length === 0) return <div className="min-h-screen bg-[var(--bg-color)] flex items-center justify-center"><div className="icon-loader animate-spin text-4xl text-[var(--primary-color)]"></div></div>;

    if (isFinished) {
        return (
            <div className="min-h-screen bg-[var(--bg-color)] flex flex-col" data-name="quiz-result" data-file="quiz-app.js">
                <Header />
                <main className="flex-1 max-w-2xl mx-auto w-full p-4 flex items-center justify-center">
                    <div className="card w-full p-8 text-center animate-pop-in">
                        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500 animate-bounce">
                            <div className="icon-trophy text-5xl"></div>
                        </div>
                        <h2 className="text-3xl font-bold mb-2 text-gray-800">Hebat, {user}!</h2>
                        <p className="text-gray-500 mb-8">Kamu telah menyelesaikan kuis <span className="font-bold text-[var(--primary-color)]">{subject.name}</span>.</p>
                        
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-indigo-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-500 mb-1">Skor Kamu</p>
                                <p className="text-3xl font-bold text-[var(--primary-color)]">{score} / {questions.length}</p>
                            </div>
                            <div className="bg-green-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-500 mb-1">Waktu</p>
                                <p className="text-3xl font-bold text-green-600">{formatTime(duration)}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button onClick={() => window.location.href = 'dashboard.html'} className="btn btn-primary w-full">
                                <div className="icon-list-ordered"></div>
                                Lihat Peringkat
                            </button>
                            <button onClick={() => window.location.href = 'subjects.html'} className="btn btn-secondary w-full">
                                <div className="icon-layout-grid"></div>
                                Pilih Pelajaran Lain
                            </button>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / questions.length) * 100;

    return (
        <div className="min-h-screen bg-[var(--bg-color)] flex flex-col" data-name="quiz-game" data-file="quiz-app.js">
            <Header />
            <main className="flex-1 max-w-2xl mx-auto w-full p-4">
                
                {/* Stats Bar */}
                <div className="flex items-center justify-between mb-6 animate-fade-in">
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-gray-600 font-bold">
                        <div className="icon-clock text-[var(--primary-color)] animate-pulse"></div>
                        {formatTime(duration)}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold text-white ${subject.color} shadow-sm`}>
                            {subject.name}
                        </span>
                        <div className="text-gray-500 font-medium">
                            Soal {currentQuestionIndex + 1}/{questions.length}
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-4 w-full bg-white rounded-full mb-8 overflow-hidden shadow-sm p-1 border border-gray-100">
                    <div className="h-full bg-gradient-to-r from-[var(--primary-color)] to-indigo-400 transition-all duration-500 ease-out rounded-full" style={{width: `${progress}%`}}></div>
                </div>

                {/* Question Card */}
                <div key={currentQuestionIndex} className="card p-6 sm:p-8 mb-8 animate-slide-in">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
                        {currentQuestion.question}
                    </h2>
                    
                    <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleOptionSelect(idx)}
                                className={`option-btn ${selectedOption === idx ? 'selected' : ''} animate-slide-in`}
                                style={{animationDelay: `${idx * 100}ms`}}
                            >
                                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg mr-3 font-bold ${selectedOption === idx ? 'bg-[var(--primary-color)] text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Action */}
                <div className="flex justify-end">
                    <button 
                        onClick={handleNext} 
                        disabled={selectedOption === null}
                        className={`btn ${selectedOption === null ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'btn-primary'}`}
                    >
                        {currentQuestionIndex === questions.length - 1 ? 'Selesai' : 'Lanjut'}
                        <div className="icon-arrow-right"></div>
                    </button>
                </div>
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <ErrorBoundary>
        <QuizApp />
    </ErrorBoundary>
);
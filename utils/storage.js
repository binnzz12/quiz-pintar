const STORAGE_KEY_USER = 'quiz_current_user';
const STORAGE_KEY_SUBJECT = 'quiz_current_subject';
const STORAGE_KEY_RESULTS = 'quiz_results';

const Storage = {
    // Current Session User
    setCurrentUser: (name) => {
        localStorage.setItem(STORAGE_KEY_USER, name);
    },
    getCurrentUser: () => {
        return localStorage.getItem(STORAGE_KEY_USER);
    },
    clearCurrentUser: () => {
        localStorage.removeItem(STORAGE_KEY_USER);
        localStorage.removeItem(STORAGE_KEY_SUBJECT);
    },

    // Current Subject Selection
    setCurrentSubject: (subjectId) => {
        localStorage.setItem(STORAGE_KEY_SUBJECT, subjectId);
    },
    getCurrentSubject: () => {
        return localStorage.getItem(STORAGE_KEY_SUBJECT);
    },

    // Quiz Results (Leaderboard)
    saveResult: (user, subjectId, subjectName, score, totalQuestions, durationSeconds) => {
        const results = Storage.getResults();
        const newResult = {
            id: Date.now(),
            user,
            subjectId,
            subjectName,
            score,
            totalQuestions,
            durationSeconds,
            date: new Date().toISOString()
        };
        results.push(newResult);
        localStorage.setItem(STORAGE_KEY_RESULTS, JSON.stringify(results));
        return newResult;
    },
    getResults: () => {
        const data = localStorage.getItem(STORAGE_KEY_RESULTS);
        return data ? JSON.parse(data) : [];
    },
    
    // Get Top Rankings (Sorted by Score DESC, then Duration ASC)
    getRankings: () => {
        const results = Storage.getResults();
        return results.sort((a, b) => {
            // Calculate percentage score for fair comparison if total questions differ
            const scoreA = (a.score / a.totalQuestions);
            const scoreB = (b.score / b.totalQuestions);
            
            if (scoreB !== scoreA) {
                return scoreB - scoreA; // Higher percentage first
            }
            return a.durationSeconds - b.durationSeconds; // Lower time first
        });
    }
};
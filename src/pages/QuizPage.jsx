import { useState } from "react";
import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import { quizBank } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

function shuffle(items) {
    const cloned = [...items];

    for (let index = cloned.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [cloned[index], cloned[randomIndex]] = [cloned[randomIndex], cloned[index]];
    }

    return cloned;
}

export default function QuizPage() {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [correctCount, setCorrectCount] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    usePageMeta(
        "BTech CSE Orbit | Quiz",
        "Dedicated quiz route for BTech CSE Orbit with a built-in free revision round for core computer science topics."
    );

    const currentQuestion = currentIndex >= 0 && !isComplete ? questions[currentIndex] : null;
    const totalQuestions = quizBank.length;
    const completedQuestions = currentIndex < 0 ? 0 : Math.min(currentIndex + (selectedIndex !== null || isComplete ? 1 : 0), totalQuestions);
    const progress = totalQuestions ? completedQuestions / totalQuestions : 0;
    const nextLabel = currentQuestion && currentIndex === questions.length - 1 ? "Show Result" : "Next Question";

    let feedback = "Pick an option to see the explanation and move ahead.";

    if (isComplete) {
        if (correctCount <= 4) {
            feedback = "Good starting point. Revisit the notes cards and run another quiz round after revision.";
        } else if (correctCount <= 7) {
            feedback = "Nice progress. You have the basics, so focus next on weak units and quick practice rounds.";
        } else {
            feedback = "Strong work. Keep revising with the linked notes and videos.";
        }
    } else if (currentQuestion && selectedIndex !== null) {
        feedback = currentQuestion.explanation;
    }

    const hero = (
        <PageHero
            pageHero
            eyebrow="Quiz Page"
            title="Test recall fast before your next exam sprint."
            summary="The quiz now has its own route, so you can revise mixed core computer science topics without the rest of the portal competing for attention."
            actions={[
                { label: "Back to Resources", to: "/resources", variant: "primary" },
                { label: "Open Roadmap Page", to: "/roadmap", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Quick revision, scoring, mixed-core questions"
            visualItems={[
                { label: "Topics", title: "DSA to AI" },
                { label: "Mode", title: "One question at a time" },
                { label: "Feedback", title: "Explanation after each answer" },
                { label: "Next", title: "Restart and repeat" }
            ]}
        />
    );

    const startQuiz = () => {
        setQuestions(shuffle(quizBank));
        setCurrentIndex(0);
        setSelectedIndex(null);
        setCorrectCount(0);
        setIsComplete(false);
    };

    const resetQuiz = () => {
        setQuestions([]);
        setCurrentIndex(-1);
        setSelectedIndex(null);
        setCorrectCount(0);
        setIsComplete(false);
    };

    const handleAnswer = (index) => {
        if (!currentQuestion || selectedIndex !== null) {
            return;
        }

        setSelectedIndex(index);
        if (index === currentQuestion.answer) {
            setCorrectCount((current) => current + 1);
        }
    };

    const goToNext = () => {
        if (selectedIndex === null) {
            return;
        }

        if (currentIndex === questions.length - 1) {
            setIsComplete(true);
            return;
        }

        setCurrentIndex((current) => current + 1);
        setSelectedIndex(null);
    };

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate quiz route for focused recall without reading clutter."
            footerDescription="Use the result here as a signal: weak score means go back to the resources route, strong score means move into roadmap and projects."
        >
            <section className="section shell">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Revision Arena</p>
                    <h2>Use this route when you want fast recall, not long reading.</h2>
                    <p>Start the round, answer one question at a time, and use the score to decide whether to return to notes or move forward.</p>
                </div>

                <div className="quiz-layout">
                    <article className="quiz-panel" data-reveal="left">
                        <p className="mini-label">Quiz Control</p>
                        <h3>Mixed computer science revision round</h3>
                        <p>This quiz pulls from core B.Tech CSE topics like DSA, DBMS, operating systems, computer networks, compiler design, and AI fundamentals.</p>

                        <div className="quiz-stats">
                            <div>
                                <strong>{totalQuestions}</strong>
                                <span>Total Questions</span>
                            </div>
                            <div>
                                <strong>{correctCount}</strong>
                                <span>Correct Answers</span>
                            </div>
                            <div>
                                <strong>{completedQuestions}</strong>
                                <span>Completed</span>
                            </div>
                        </div>

                        <div className="quiz-button-row">
                            <button className="button primary" type="button" onClick={startQuiz}>
                                {currentIndex < 0 ? "Start Quiz" : "Restart Quiz"}
                            </button>
                            <button className="button secondary" type="button" onClick={resetQuiz}>
                                Reset
                            </button>
                        </div>
                    </article>

                    <article className="quiz-card" data-reveal="right">
                        <div className="quiz-topline">
                            <p>{isComplete ? "Round complete" : currentQuestion ? `Question ${currentIndex + 1} of ${questions.length}` : "Ready for your first question"}</p>
                            <span className="score-pill">{`Score ${correctCount}/${totalQuestions}`}</span>
                        </div>

                        <div className="quiz-progress-bar" aria-hidden="true">
                            <span style={{ transform: `scaleX(${progress})` }}></span>
                        </div>

                        <p className="quiz-topic">{isComplete ? "Quiz complete" : currentQuestion ? currentQuestion.topic : "Mixed core computer science"}</p>
                        <h2 className="quiz-question">
                            {isComplete
                                ? `You scored ${correctCount} out of ${totalQuestions}.`
                                : currentQuestion
                                    ? currentQuestion.question
                                    : "Press Start Quiz to begin a quick revision round."}
                        </h2>

                        <div className="quiz-options">
                            {currentQuestion && !isComplete
                                ? currentQuestion.options.map((option, index) => {
                                    let stateClass = "";

                                    if (selectedIndex !== null) {
                                        if (index === currentQuestion.answer) {
                                            stateClass = " correct";
                                        } else if (index === selectedIndex) {
                                            stateClass = " incorrect";
                                        }
                                    }

                                    return (
                                        <button
                                            key={`${currentQuestion.question}-${option}`}
                                            className={`quiz-option${stateClass}`}
                                            type="button"
                                            disabled={selectedIndex !== null}
                                            onClick={() => handleAnswer(index)}
                                        >
                                            {option}
                                        </button>
                                    );
                                })
                                : null}
                        </div>

                        <p className={`quiz-feedback${selectedIndex === null && !isComplete ? "" : correctCount >= 0 && selectedIndex !== null && currentQuestion && selectedIndex === currentQuestion.answer ? " is-correct" : isComplete ? " is-correct" : " is-incorrect"}`}>
                            {feedback}
                        </p>

                        <div className="quiz-footer">
                            <button
                                className="button secondary"
                                type="button"
                                disabled={!currentQuestion || selectedIndex === null || isComplete}
                                onClick={goToNext}
                            >
                                {nextLabel}
                            </button>
                        </div>
                    </article>
                </div>
            </section>
        </AppShell>
    );
}

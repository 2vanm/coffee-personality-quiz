"use client";

import { useState, useEffect, useCallback } from "react";

type Personality = "cozy" | "social" | "health" | "indulgent";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface Result {
  title: string;
  coffee: string;
  tagline: string;
  emoji: string;
  description: string;
}

const questions: Question[] = [
  {
    question: "Which Hogwarts house speaks to you?",
    answers: [
      { text: "Hufflepuff - loyal, kind, always there for friends", icon: "\u{1F9A1}", personality: "cozy" },
      { text: "Gryffindor - brave, social, life of the party", icon: "\u{1F981}", personality: "social" },
      { text: "Ravenclaw - mindful, balanced, values wellness", icon: "\u{1F985}", personality: "health" },
      { text: "Slytherin - ambitious, indulgent, treats yourself", icon: "\u{1F40D}", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a Netflix vibe for a rainy Sunday:",
    answers: [
      { text: "A comfort rewatch you've seen 10 times", icon: "\u{1F6CB}\uFE0F", personality: "cozy" },
      { text: "A reality show you can gossip about", icon: "\u{1F37F}", personality: "social" },
      { text: "A nature documentary or meditation series", icon: "\u{1F33F}", personality: "health" },
      { text: "A lavish drama with beautiful everything", icon: "\u2728", personality: "indulgent" },
    ],
  },
  {
    question: "You're at a party. Where do you end up?",
    answers: [
      { text: "On the couch having a deep one-on-one chat", icon: "\u{1F4AC}", personality: "cozy" },
      { text: "In the middle of the dance floor", icon: "\u{1F483}", personality: "social" },
      { text: "Outside getting fresh air and people-watching", icon: "\u{1F319}", personality: "health" },
      { text: "At the snack table living your best life", icon: "\u{1F9C1}", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { text: "Time travel (to relive your favorite moments)", icon: "\u23F3", personality: "cozy" },
      { text: "Telepathy (to know what everyone's thinking)", icon: "\u{1F9E0}", personality: "social" },
      { text: "Flying (freedom and fresh air)", icon: "\u{1F54A}\uFE0F", personality: "health" },
      { text: "Shapeshifting (become anyone, do anything)", icon: "\u{1F3AD}", personality: "indulgent" },
    ],
  },
  {
    question: "Your dream vacation is:",
    answers: [
      { text: "A cabin with books, blankets, and a fireplace", icon: "\u{1F3D4}\uFE0F", personality: "cozy" },
      { text: "A group trip with all your friends", icon: "\u{1F389}", personality: "social" },
      { text: "A hiking retreat in the mountains", icon: "\u{1F97E}", personality: "health" },
      { text: "An all-inclusive resort with room service", icon: "\u{1F3D6}\uFE0F", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a Disney character:",
    answers: [
      { text: "Winnie the Pooh", icon: "\u{1F36F}", personality: "cozy" },
      { text: "Moana", icon: "\u{1F30A}", personality: "social" },
      { text: "Pocahontas", icon: "\u{1F343}", personality: "health" },
      { text: "Ratatouille's Remy", icon: "\u{1F468}\u200D\u{1F373}", personality: "indulgent" },
    ],
  },
];

const results: Record<Personality, Result> = {
  cozy: {
    title: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    emoji: "\u2615",
    description: "You're all about warmth, comfort, and the simple pleasures. Your ideal coffee is like a hug in a mug - reliable, comforting, and always there when you need it. You don't need fancy - you need familiar.",
  },
  social: {
    title: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    emoji: "\u{1F98B}",
    description: "You light up every room you walk into, and your coffee should match that energy. A cappuccino is social, fun, and always a crowd-pleaser - just like you. Coffee dates are your love language.",
  },
  health: {
    title: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    emoji: "\u{1F331}",
    description: "You're mindful about what goes into your body and your day. An oat milk americano is clean, refreshing, and guilt-free - the perfect fuel for your morning run or yoga session. Balance is your superpower.",
  },
  indulgent: {
    title: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    emoji: "\u{1F36B}",
    description: "Life is short - treat yourself! You believe coffee should be an experience, not just caffeine. A mocha with whip is rich, indulgent, and unapologetically delicious. You deserve every sip.",
  },
};

const TIMER_SECONDS = 10;

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    cozy: 0,
    social: 0,
    health: 0,
    indulgent: 0,
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [pulseButton, setPulseButton] = useState(false);

  const handleRandomAnswer = useCallback(() => {
    if (animating) return;
    const randomIndex = Math.floor(Math.random() * 4);
    const personality = questions[currentQuestion].answers[randomIndex].personality;
    setSelectedAnswer(randomIndex);
    setAnimating(true);
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setAnimating(false);
        setTimeLeft(TIMER_SECONDS);
      } else {
        setScreen("result");
      }
    }, 400);
  }, [animating, currentQuestion, scores]);

  // Timer for quiz questions
  useEffect(() => {
    if (screen !== "quiz" || animating) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleRandomAnswer();
          return TIMER_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [screen, animating, currentQuestion, handleRandomAnswer]);

  // Pulse effect when time is low
  useEffect(() => {
    setPulseButton(timeLeft <= 3 && screen === "quiz");
  }, [timeLeft, screen]);

  const handleStart = () => {
    setScreen("quiz");
    setTimeLeft(TIMER_SECONDS);
  };

  const handleAnswer = (personality: Personality, index: number) => {
    if (animating) return;
    setSelectedAnswer(index);
    setAnimating(true);

    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setAnimating(false);
        setTimeLeft(TIMER_SECONDS);
      } else {
        setScreen("result");
      }
    }, 400);
  };

  const getResult = (): Result => {
    const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);
    return results[sorted[0][0] as Personality];
  };

  const handleRetake = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setScores({ cozy: 0, social: 0, health: 0, indulgent: 0 });
    setSelectedAnswer(null);
    setAnimating(false);
    setTimeLeft(TIMER_SECONDS);
  };

  // Welcome Screen - BIG and punchy
  if (screen === "welcome") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(circle at 50% 40%, var(--accent) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 text-center max-w-2xl w-full animate-fade-in-up">
          <div className="text-8xl md:text-9xl mb-8 animate-bounce-slow">{"\u2615"}</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {"What's Your "}
            <span style={{ color: "var(--accent)" }}>Coffee</span>
            {" Personality?"}
          </h1>
          <p className="text-xl md:text-2xl mb-4" style={{ color: "#888" }}>
            6 questions. 10 seconds each. No overthinking.
          </p>
          <p className="text-lg mb-12" style={{ color: "#666" }}>
            Trust your gut and discover your perfect brew.
          </p>
          <button
            onClick={handleStart}
            className="px-14 py-6 rounded-2xl text-2xl font-bold text-white transition-all duration-200 hover:scale-110 cursor-pointer animate-pulse-glow"
            style={{ backgroundColor: "var(--accent)" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--accent)")}
          >
            {"LET'S GO \u2192"}
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen with timer
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;
    const timerPercent = (timeLeft / TIMER_SECONDS) * 100;
    const isUrgent = timeLeft <= 3;
    const isCritical = timeLeft <= 2;

    return (
      <div
        className="min-h-screen flex items-center justify-center p-6 transition-all duration-300"
        style={{
          background: isCritical
            ? "radial-gradient(circle at 50% 50%, rgba(250,128,114,0.15) 0%, var(--background) 70%)"
            : "var(--background)",
        }}
      >
        <div
          key={currentQuestion}
          className="max-w-xl w-full animate-scale-in"
          style={{
            background: "var(--card-bg)",
            borderRadius: "16px",
            padding: "40px",
            border: `1px solid ${isUrgent ? "var(--accent)" : "var(--card-border)"}`,
            transition: "border-color 0.3s",
          }}
        >
          {/* Timer bar */}
          <div className="mb-4">
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "var(--card-border)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${timerPercent}%`,
                  background: isUrgent ? "#ff4444" : "var(--accent)",
                  transition: "width 1s linear, background 0.3s",
                }}
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span
                className="text-sm font-bold"
                style={{
                  color: isUrgent ? "#ff4444" : "#666",
                  fontSize: isUrgent ? "16px" : "14px",
                  transition: "all 0.3s",
                }}
              >
                {isUrgent ? `\u23F0 ${timeLeft}s - HURRY!` : `${timeLeft}s`}
              </span>
              <span className="text-sm" style={{ color: "#666" }}>
                {currentQuestion + 1}/{questions.length}
              </span>
            </div>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className="flex-1 h-1 rounded-full overflow-hidden"
              style={{ background: "var(--card-border)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: "var(--accent)" }}
              />
            </div>
          </div>

          {/* Question */}
          <h2
            className="text-xl font-bold mb-6 transition-all duration-300"
            style={{
              color: isUrgent ? "#fff" : "#ddd",
              transform: isCritical ? "scale(1.05)" : "scale(1)",
            }}
          >
            {q.question}
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality, i)}
                className={`text-left rounded-xl px-5 py-4 transition-all duration-200 cursor-pointer ${
                  pulseButton ? "animate-urgency" : ""
                }`}
                style={{
                  background: selectedAnswer === i ? "var(--accent)" : "var(--option-bg)",
                  border: `1px solid ${selectedAnswer === i ? "var(--accent)" : isUrgent ? "rgba(250,128,114,0.4)" : "var(--option-border)"}`,
                  color: selectedAnswer === i ? "#fff" : "#bbb",
                  transform: selectedAnswer === i ? "scale(1.02)" : "scale(1)",
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={(e) => {
                  if (selectedAnswer === null) {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.color = "#fff";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedAnswer === null) {
                    e.currentTarget.style.borderColor = isUrgent ? "rgba(250,128,114,0.4)" : "var(--option-border)";
                    e.currentTarget.style.color = "#bbb";
                  }
                }}
              >
                <span className="mr-3 text-xl">{answer.icon}</span>
                <span className="font-medium">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const result = getResult();
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full text-center animate-fade-in-up">
        <div className="text-7xl mb-6">{result.emoji}</div>
        <div
          className="text-sm font-bold mb-3 tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          Your Coffee Personality
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          {result.title}
        </h1>
        <p className="text-xl mb-6 italic" style={{ color: "#888" }}>
          {`"${result.tagline}"`}
        </p>
        <div
          className="rounded-2xl p-6 mb-6"
          style={{
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        >
          <div
            className="text-sm uppercase tracking-wider mb-2 font-bold"
            style={{ color: "var(--accent)" }}
          >
            Your Perfect Brew
          </div>
          <div className="text-2xl font-bold mb-4">{result.coffee}</div>
          <p style={{ color: "#999" }} className="leading-relaxed">
            {result.description}
          </p>
        </div>
        <button
          onClick={handleRetake}
          className="px-8 py-3 rounded-xl font-bold transition-all duration-200 hover:scale-105 cursor-pointer"
          style={{
            background: "transparent",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent)";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--accent)";
          }}
        >
          Retake Quiz
        </button>
      </div>
    </div>
  );
}

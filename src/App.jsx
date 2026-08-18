import { useState } from "react";
import "./App.css";

const advices = [
  {
    category: "Study",
    text: "Learn something new every day, even if it is just for 30 minutes.",
    emoji: "📚",
  },
  {
    category: "Career",
    text: "Don't wait until you are perfect. Start applying and improve while you grow.",
    emoji: "💼",
  },
  {
    category: "Programming",
    text: "Practice coding every day. Building projects is better than only watching tutorials.",
    emoji: "💻",
  },
  {
    category: "Life",
    text: "Don't compare your journey with others. Focus on your own progress.",
    emoji: "🌱",
  },
  {
    category: "Success",
    text: "Small consistent actions can create huge results over time.",
    emoji: "🚀",
  },
  {
    category: "Mindset",
    text: "Failure is not the end. Learn from it and try again.",
    emoji: "🧠",
  },
];

function App() {
  const [step, setStep] = useState(0);

  const nextAdvice = () => {
    setStep((current) =>
      current === advices.length - 1 ? 0 : current + 1
    );
  };

  const previousAdvice = () => {
    setStep((current) =>
      current === 0 ? advices.length - 1 : current - 1
    );
  };

  const randomAdvice = () => {
    let randomNumber = Math.floor(Math.random() * advices.length);

    while (randomNumber === step && advices.length > 1) {
      randomNumber = Math.floor(Math.random() * advices.length);
    }

    setStep(randomNumber);
  };

  return (
    <div className="app">
      <div className="advice-container">

        <div className="header">
        
          <div>
            <h1>Advice App</h1>
            <p>Little advice, big difference.</p>
          </div>
        </div>

        <div className="progress">
          {advices.map((_, index) => (
            <div
              key={index}
              className={`progress-item ${
                index === step ? "active" : ""
              }`}
            ></div>
          ))}
        </div>

        <div className="advice-card">
          <div className="emoji">{advices[step].emoji}</div>

          <span className="category">
            {advices[step].category}
          </span>

          <h2>Today's Advice</h2>

          <p className="advice-text">
            "{advices[step].text}"
          </p>

          <span className="counter">
            {step + 1} / {advices.length}
          </span>
        </div>

        <div className="buttons">
          <button onClick={previousAdvice} className="secondary-btn">
            ← Previous
          </button>

          <button onClick={randomAdvice} className="random-btn">
            🎲 Random
          </button>

          <button onClick={nextAdvice} className="primary-btn">
            Next →
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;
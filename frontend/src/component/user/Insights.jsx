import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ===================================================
   MENU ITEM COMPONENT
=================================================== */
const MenuItem = ({ label, icon, onClick, open, hovered, setHovered }) => (
  <div
    onClick={onClick}
    onMouseEnter={() => setHovered(label)}
    onMouseLeave={() => setHovered(null)}
    style={{
      ...styles.menuItem,
      backgroundColor:
        hovered === label ? "rgba(34,211,238,0.15)" : "transparent"
    }}
  >
    <span>{icon}</span>
    {open && <span>{label}</span>}
  </div>
);

/* ===================================================
   QUESTION BANK
=================================================== */
 

/* ================= QUESTION BANK ================= */

const questionBank = {
  easy: [
    {
      question: "What is JVM?",
      options: ["Java Variable Machine", "Java Virtual Machine", "Java Verified Machine", "Java View Machine"],
      answer: 1
    },
    {
      question: "Java is a ____ language.",
      options: ["Procedural", "Object-Oriented", "Machine", "Markup"],
      answer: 1
    },
    {
      question: "Which keyword is used to define a class?",
      options: ["function", "class", "define", "object"],
      answer: 1
    },
    {
      question: "Which method is entry point?",
      options: ["start()", "main()", "run()", "init()"],
      answer: 1
    },
    {
      question: "Java supports platform independence using?",
      options: ["JDK", "JVM", "Compiler", "Interpreter"],
      answer: 1
    },
    {
      question: "Which symbol ends Java statement?",
      options: [".", ",", ";", ":"],
      answer: 2
    },
    {
      question: "Which keyword is used for inheritance?",
      options: ["extends", "inherit", "super", "this"],
      answer: 0
    },
    {
      question: "Which is primitive datatype?",
      options: ["String", "Array", "int", "Class"],
      answer: 2
    },
    {
      question: "Which keyword is used to create object?",
      options: ["new", "create", "make", "init"],
      answer: 0
    },
    {
      question: "Java files end with?",
      options: [".class", ".java", ".jar", ".txt"],
      answer: 1
    }
  ],

  medium: [
    {
      question: "Which concept allows same method name with different parameters?",
      options: ["Overloading", "Overriding", "Encapsulation", "Abstraction"],
      answer: 0
    },
    {
      question: "Which access modifier is most restrictive?",
      options: ["public", "protected", "private", "default"],
      answer: 2
    },
    {
      question: "Which collection does not allow duplicates?",
      options: ["List", "Set", "ArrayList", "Vector"],
      answer: 1
    },
    {
      question: "Which interface is implemented by ArrayList?",
      options: ["Set", "Map", "List", "Queue"],
      answer: 2
    },
    {
      question: "Which keyword prevents inheritance?",
      options: ["static", "final", "const", "super"],
      answer: 1
    },
    {
      question: "Which block handles exceptions?",
      options: ["try", "catch", "throw", "finally"],
      answer: 1
    },
    {
      question: "Which package contains Scanner?",
      options: ["java.io", "java.util", "java.lang", "java.sql"],
      answer: 1
    },
    {
      question: "Which memory stores objects?",
      options: ["Stack", "Heap", "Cache", "Register"],
      answer: 1
    },
    {
      question: "Wrapper class for int?",
      options: ["Integer", "Int", "Number", "Wrapper"],
      answer: 0
    },
    {
      question: "Which loop guarantees execution at least once?",
      options: ["for", "while", "do-while", "foreach"],
      answer: 2
    }
  ],

  hard: [
    {
      question: "Which principle hides implementation details?",
      options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"],
      answer: 1
    },
    {
      question: "Which type of polymorphism occurs at runtime?",
      options: ["Method Overloading", "Method Overriding", "Constructor", "Operator"],
      answer: 1
    },
    {
      question: "Which class is superclass of all classes?",
      options: ["Main", "Object", "Class", "System"],
      answer: 1
    },
    {
      question: "Which keyword refers parent class?",
      options: ["this", "super", "parent", "base"],
      answer: 1
    },
    {
      question: "Which interface supports functional programming?",
      options: ["Runnable", "Serializable", "Functional Interface", "Cloneable"],
      answer: 2
    },
    {
      question: "Which feature introduced in Java 8?",
      options: ["Lambda", "Generics", "Multithreading", "Applet"],
      answer: 0
    },
    {
      question: "Which stream supports byte input?",
      options: ["Reader", "InputStream", "Writer", "OutputStream"],
      answer: 1
    },
    {
      question: "Which exception is unchecked?",
      options: ["IOException", "SQLException", "NullPointerException", "InterruptedException"],
      answer: 2
    },
    {
      question: "Which keyword is used for thread creation?",
      options: ["thread", "Runnable", "run", "execute"],
      answer: 1
    },
    {
      question: "Which annotation overrides method?",
      options: ["@Override", "@Super", "@Method", "@Extend"],
      answer: 0
    }
  ]
};


/* ===================================================
   LEVEL SELECTION COMPONENT
=================================================== */
const LevelSelection = ({ startQuiz }) => (
  <div style={styles.levelWrapper}>
    <h2>Select Difficulty Level</h2>

    <div style={styles.levelGrid}>
      {["easy", "medium", "hard"].map((lvl) => (
        <div
          key={lvl}
          style={styles.levelCard}
          onClick={() => startQuiz(lvl)}
        >
          <h3>{lvl.toUpperCase()}</h3>
          <p>10 Questions</p>
        </div>
      ))}
    </div>
  </div>
);

/* ===================================================
   QUIZ COMPONENT
=================================================== */
const QuizScreen = ({ questions, currentQ, selected, setSelected, nextQuestion }) => (
  <div style={styles.quizCard}>
    <h3>Question {currentQ + 1} / 10</h3>

    <p style={styles.questionText}>
      {questions[currentQ].question}
    </p>

    {questions[currentQ].options.map((opt, i) => (
      <div
        key={i}
        onClick={() => setSelected(i)}
        style={{
          ...styles.option,
          background: selected === i ? "#22d3ee" : "#f1f5f9",
          color: selected === i ? "white" : "#111"
        }}
      >
        {opt}
      </div>
    ))}

    <button
      style={styles.primaryBtn}
      disabled={selected === null}
      onClick={nextQuestion}
    >
      Next
    </button>
  </div>
);

/* ===================================================
   RESULT COMPONENT
=================================================== */
const ResultScreen = ({ score, restart }) => (
  <div style={styles.resultCard}>
    <h2>Quiz Completed 🎉</h2>
    <h3>Score : {score} / 10</h3>

    <button style={styles.primaryBtn} onClick={restart}>
      Restart Quiz
    </button>
  </div>
);

/* ===================================================
   MAIN COMPONENT
=================================================== */
const Insights = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  /* START QUIZ */
  const startQuiz = (lvl) => {
    const shuffled = [...questionBank[lvl]].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 10));
    setLevel(lvl);
  };

  /* NEXT QUESTION */
  const nextQuestion = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }

    setSelected(null);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setFinished(true);
    }
  };

  /* RESTART */
  const restartQuiz = () => {
    setLevel(null);
    setScore(0);
    setCurrentQ(0);
    setFinished(false);
  };

  return (
    <div style={styles.page}>

      {/* SIDEBAR */}
      <div style={{ ...styles.sidebar, width: open ? 220 : 70 }}>
        <div style={styles.sidebarHeader}>
          <span style={styles.hamburger} onClick={() => setOpen(!open)}>☰</span>
          {open && <h3 style={styles.brand}>EduPredict</h3>}
        </div>

        <div style={styles.menu}>
          <MenuItem
            label="Dashboard"
            icon="📊"
            open={open}
            hovered={hovered}
            setHovered={setHovered}
            onClick={() => navigate("/userdashboard")}
          />

          <MenuItem
            label="Java Quiz"
            icon="🧠"
            open={open}
            hovered={hovered}
            setHovered={setHovered}
            onClick={() => {}}
          />
        </div>

        <div style={styles.sidebarFooter}>
          <button style={styles.logoutBtn} onClick={() => navigate("/")}>
            🚪 {open && "Logout"}
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.header}>
          <h2>Java Knowledge Quiz</h2>
          <p>Choose difficulty and test your skills</p>
        </div>

        <div style={styles.bodyWrapper}>
          {!level && <LevelSelection startQuiz={startQuiz} />}
          {level && !finished && (
            <QuizScreen
              questions={questions}
              currentQ={currentQ}
              selected={selected}
              setSelected={setSelected}
              nextQuestion={nextQuestion}
            />
          )}
          {finished && (
            <ResultScreen
              score={score}
              restart={restartQuiz}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* ===================================================
   STYLES
=================================================== */

const styles = {

  page: {
    display: "flex",
    height: "100vh",
    background: "#f4f6f9",
    fontFamily: "Segoe UI"
  },

  sidebar: {
    background: "#020617",
    color: "white",
    display: "flex",
    flexDirection: "column"
  },

  sidebarHeader: { padding: 20 },
  hamburger: { fontSize: 20, cursor: "pointer" },
  brand: { color: "#22d3ee" },
  menu: { flex: 1, padding: 10 },

  menuItem: {
    display: "flex",
    gap: 12,
    padding: 12,
    borderRadius: 10,
    cursor: "pointer"
  },

  sidebarFooter: { padding: 12 },

  logoutBtn: {
    width: "100%",
    padding: 10,
    borderRadius: 8,
    border: "none",
    background: "#22d3ee"
  },

  main: { flex: 1, display: "flex", flexDirection: "column" },

  header: {
    background: "#fff",
    padding: "24px 32px",
    borderBottom: "1px solid #ddd"
  },

  bodyWrapper: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 40
  },

  levelWrapper: { textAlign: "center" },

  levelGrid: {
    display: "flex",
    gap: 30,
    marginTop: 20
  },

  levelCard: {
    width: 220,
    background: "#fff",
    padding: 40,
    borderRadius: 16,
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },

  quizCard: {
    width: 520,
    background: "#fff",
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },

  questionText: {
    fontSize: 18,
    fontWeight: 600,
    marginBottom: 24
  },

  option: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    cursor: "pointer"
  },

  primaryBtn: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    border: "none",
    background: "#22d3ee",
    marginTop: 20,
    cursor: "pointer"
  },

  resultCard: {
    width: 420,
    background: "#fff",
    padding: 40,
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  }
};

export default Insights;

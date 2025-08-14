import { useState, useEffect, useRef } from 'react';
import { quizData } from '../../data/quizData';
import Home from './Home';
import Layout from "../Layout.jsx";
// ✅ Import Layout

// Image imports
import roadNarrowsSign from '../../assets/roadnarrowsaheadsign.png';
import slipperyRoadSign from '../../assets/slipperyroadaheadsign.webp';
import railwayCrossingSign from '../../assets/railwaycrossingsign.jpeg';
import policeOfficerSign from '../../assets/policeofficersign.png';
import yJunctionSign from '../../assets/yjunctionsign.webp';
import steepDeclineSign from '../../assets/steepdeclinesign.png';
import pedestrianCrossingSign from '../../assets/pedestriancrossingaheadsign.png';
import noParkingSign from '../../assets/noparking.png';
import rightBendSign from '../../assets/rightbend.png';
import roundaboutSign from '../../assets/roundabout.png';

function Quiz() {
  const INITIAL_TIME = 180;
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [totalTimeLeft, setTotalTimeLeft] = useState(INITIAL_TIME);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const optionRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const Question = quizData[index];

  const imageMap = {
    1: roadNarrowsSign,
    2: slipperyRoadSign,
    3: railwayCrossingSign,
    4: policeOfficerSign,
    5: yJunctionSign,
    6: steepDeclineSign,
    7: pedestrianCrossingSign,
    8: noParkingSign,
    9: rightBendSign,
    10: roundaboutSign,
  };

  const startQuiz = () => setIsQuizStarted(true);

  const checkAns = (e, answer) => {
    if (!lock) {
      const isCorrect = Question.Answer === answer;
      setSelectedAnswers((prev) => ({
        ...prev,
        [index]: { selected: answer, isCorrect },
      }));

      if (isCorrect) {
        e.target.classList.add('bg-green-500', 'text-white');
        setScore(score + 10);
      } else {
        e.target.classList.add('bg-red-500', 'text-white');
        optionRefs[Question.Answer - 1].current.classList.add('bg-green-500', 'text-white');
      }
      setLock(true);
    }
  };

  const handleNext = () => {
    if (index < quizData.length - 1) {
      setIndex(index + 1);
      setLock(false);
      optionRefs.forEach((option) =>
        option.current.classList.remove('bg-red-500', 'bg-green-500', 'text-white')
      );
      const nextAnswer = selectedAnswers[index + 1];
      if (nextAnswer) {
        if (nextAnswer.isCorrect) {
          optionRefs[nextAnswer.selected - 1].current.classList.add('bg-green-500', 'text-white');
        } else {
          optionRefs[nextAnswer.selected - 1].current.classList.add('bg-red-500', 'text-white');
          optionRefs[quizData[index + 1].Answer - 1].current.classList.add('bg-green-500', 'text-white');
        }
        setLock(true);
      }
    } else {
      setResult(true);
    }
  };

  const handlePrevious = () => {
    if (index > 0) {
      setIndex(index - 1);
      setLock(false);
      optionRefs.forEach((option) =>
        option.current.classList.remove('bg-red-500', 'text-white', 'bg-green-500')
      );
      const prevAnswer = selectedAnswers[index - 1];
      if (prevAnswer) {
        if (prevAnswer.isCorrect) {
          optionRefs[prevAnswer.selected - 1].current.classList.add('bg-green-500', 'text-white');
        } else {
          optionRefs[prevAnswer.selected - 1].current.classList.add('bg-red-500', 'text-white');
          optionRefs[quizData[index - 1].Answer - 1].current.classList.add('bg-green-500', 'text-white');
        }
        setLock(true);
      }
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setResult(false);
    setTotalTimeLeft(INITIAL_TIME);
    setSelectedAnswers({});
    setIsQuizStarted(false);
  };

  useEffect(() => {
    if (totalTimeLeft === 0) {
      window.alert("Time is over! Submitting your quiz.");
      setResult(true);
    } else if (!result) {
      const timer = setInterval(() => setTotalTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [totalTimeLeft, result]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return isQuizStarted ? (
    <Layout>
      <h1 className="text-3xl font-bold text-indigo-600 mb-4">🚦 Driving School Quiz 🚦</h1>

      {result ? (
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-green-500 mb-4">
            You Scored {score} out of {quizData.length * 10}
          </h2>
          <button
            onClick={reset}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium rounded-full shadow-md hover:scale-105 transform transition"
          >
            Reset
          </button>
        </div>
      ) : (
        <>
          <h3 className="text-xl font-medium text-gray-800 mb-4">
            {index + 1}. {Question.question}
          </h3>

          {imageMap[Question.imageId] && (
            <img
              src={imageMap[Question.imageId]}
              alt={Question.alt || 'Question image'}
              className="w-40 max-w-md mx-auto rounded-lg shadow-lg mb-6"
            />
          )}

          <ul className="space-y-4 text-left">
            {['option1', 'option2', 'option3', 'option4'].map((option, i) => (
              <li
                key={i}
                ref={optionRefs[i]}
                onClick={(e) => checkAns(e, i + 1)}
                className="cursor-pointer p-4 bg-gray-100 rounded-lg shadow hover:bg-indigo-50 border hover:border-indigo-500 transition"
              >
                {Question[option]}
              </li>
            ))}
          </ul>

          <div className="justify-end mt-4 text-sm font-medium text-gray-600 text-center">
            ⏱️ Time Left: <span className="text-indigo-600">{formatTime(totalTimeLeft)}</span>
          </div>

          <div className="mt-6 flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={index === 0}
              className={`px-6 py-2 ${
                index === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-indigo-500 text-white hover:scale-105 transform transition'
              } font-medium rounded-full shadow`}
            >
              Previous
            </button>

            {index < quizData.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!lock}
                className={`px-6 py-2 ${
                  !lock
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-indigo-500 text-white hover:scale-105 transform transition'
                } font-medium rounded-full shadow`}
              >
                Next
              </button>
            ) : (
              <button
                onClick={() => setResult(true)}
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition"
              >
                Submit
              </button>
            )}
          </div>

          <div className="text-gray-500 text-sm mt-4 text-center">
            Question {index + 1} of {quizData.length}
          </div>
        </>
      )}
    </Layout>
  ) : (
    <Home startQuiz={startQuiz} />
  );
}

export default Quiz;

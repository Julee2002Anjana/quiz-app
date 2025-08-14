import PropTypes from 'prop-types';
import Layout from "../Layout";

 // Adjust the path if needed

function Home({ startQuiz }) {
  return (
    <Layout>
      {/* Title */}
      <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-600 to-pink-500 text-transparent bg-clip-text mb-4">
        🚗 Driving School Quiz Application 🚗
      </h1>

      {/* Description */}
      <p className="text-base md:text-lg text-gray-600 leading-relaxed">
        Test your knowledge of traffic rules and road safety in this fun and engaging quiz. Perfect for learning and improving your driving skills!
      </p>

      {/* Ordered List */}
      <ol className="list-decimal list-inside text-left text-sm md:text-lg text-gray-700 space-y-3 md:space-y-4 bg-gray-100 p-4 md:p-6 rounded-xl shadow-inner mx-auto">
        <li>Answer 10 interactive questions one at a time.</li>
        <li>Earn 10 points for each correct answer.</li>
        <li>Choose the best option for each question.</li>
        <li>Review your results and improve your skills.</li>
      </ol>

      {/* Footer */}
      <p className="text-sm text-gray-500">
        Ready to become a driving expert? Click start and begin your journey!
      </p>

      {/* Start Button */}
      <div className="flex items-center justify-center">
        <button
          onClick={startQuiz}
          className="py-3 px-6 md:py-4 md:px-8 bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-lg md:text-xl font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition transform duration-300 focus:ring-4 focus:ring-indigo-400 focus:outline-none"
        >
          Start Quiz 🚦
        </button>
      </div>
    </Layout>
  );
}

Home.propTypes = {
  startQuiz: PropTypes.func.isRequired,
};

export default Home;

import PropTypes from 'prop-types';

function Layout({ children }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-gray-800">
      <div className="bg-white shadow-2xl rounded-3xl px-6 py-4 md:px-10 md:py-6 max-w-lg w-full text-center space-y-4">
        {children}
      </div>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;

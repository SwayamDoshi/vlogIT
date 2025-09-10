const React = require("react");
const TopNav = require('../components/TopNav');
require('bootstrap/dist/css/bootstrap.min.css');
require('antd/dist/reset.css');
require('../public/css/style.css');
const { ToastContainer } = require('react-toastify');
require('react-toastify/dist/ReactToastify.css');
const { Provider } = require('../context');

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Provider>
        <ToastContainer position='top-center' />
        <TopNav />
        <Component {...pageProps} />
      </Provider>
    </>
  );
}

module.exports = MyApp;

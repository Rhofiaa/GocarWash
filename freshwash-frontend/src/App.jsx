import { useEffect } from 'react';
import axios from 'axios';
import Router from './routes/router';

function App() {
  useEffect(() => {
    // Add cache busting interceptor - add timestamp to all GET requests
    axios.interceptors.request.use(config => {
      if (config.method === 'get') {
        // Add timestamp parameter to bypass caching
        config.params = config.params || {};
        config.params['_t'] = Date.now();
      }
      return config;
    }, error => {
      return Promise.reject(error);
    });
  }, []);

  return <Router />;
}

export default App;

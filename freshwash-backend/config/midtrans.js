// Midtrans Configuration for Backend
// Load from environment variables

const midtransClient = require('midtrans-client');

// Initialize Snap for payment token generation
const getSnap = () => {
  return new midtransClient.Snap({
    isProduction: process.env.NODE_ENV === 'production' ? true : false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY,
  });
};

// Initialize CoreApi for payment status verification
const getCoreApi = () => {
  return new midtransClient.CoreApi({
    isProduction: process.env.NODE_ENV === 'production' ? true : false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY,
  });
};

module.exports = {
  getSnap,
  getCoreApi,
  isProduction: process.env.NODE_ENV === 'production' ? true : false,
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.MIDTRANS_CLIENT_KEY,
};

/**
 * API Configuration
 * This file contains the base URL for all API requests
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export default API_BASE_URL;
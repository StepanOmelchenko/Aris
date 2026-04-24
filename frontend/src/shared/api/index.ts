export * from './generated/models';

import axios from 'axios';
import { AuthApi, BooksApi, HealthApi, Configuration } from './generated';

const axiosInstance = axios.create({
  withCredentials: true,
});

const apiConfig = new Configuration({
  basePath: '',
});

export const api = {
  auth: new AuthApi(apiConfig, undefined, axiosInstance),
  books: new BooksApi(apiConfig, undefined, axiosInstance),
  health: new HealthApi(apiConfig, undefined, axiosInstance),
};

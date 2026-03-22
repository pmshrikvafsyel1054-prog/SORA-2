import { generateWithMock } from './mockProvider.js';
import { generateWithHttp } from './httpProvider.js';

export const providers = {
  mock: {
    generate: generateWithMock
  },
  http: {
    generate: generateWithHttp
  }
};

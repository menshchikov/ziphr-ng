import {photosReducer, initialState} from './photos.reducer';

describe('Photos Reducer', () => {
  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = photosReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});

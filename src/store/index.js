import { configureStore } from '@reduxjs/toolkit';
import mainReducer from './mainReducer'; // Import your root reducer

const store = configureStore({
  reducer: { 
    main: mainReducer
  },
});

export default store;
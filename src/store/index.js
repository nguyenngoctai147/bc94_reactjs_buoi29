import { configureStore } from "@reduxjs/toolkit";
import bookingSeatSlice from "./../movie-theater/slice";

const store = configureStore({
  reducer: {
    bookingSeatSlice,
  },
});

export default store;

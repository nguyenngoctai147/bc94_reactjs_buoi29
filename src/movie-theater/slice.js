import { createSlice } from "@reduxjs/toolkit";
import data from "./../../data.json";

const findIndexSeat = (data, soGhe) => {
  return data.findIndex((item) => item.soGhe === soGhe);
};

const initialState = {
  listSeat: data,
  listCart: [],
};

const bookingSeatSlice = createSlice({
  name: "bookingSeatSlice",
  initialState,
  reducers: {
    onHandleSelectedSeat: (state, action) => {
      const { payload } = action;
      let selectedListSeat = null;

      state.listSeat.forEach((row) => {
        row.danhSachGhe.forEach((seat) => {
          if (seat.soGhe === payload) {
            seat.selected = !seat.selected;
            selectedListSeat = { ...seat };
          }
        });
      });
      if (selectedListSeat) {
        const index = findIndexSeat(state.listCart, payload);
        if (selectedListSeat.selected) {
          if (index === -1) {
            state.listCart.push(selectedListSeat);
          }
        } else if (index !== -1) {
          state.listCart.splice(index, 1);
        }
      }
    },
    onHandleDeleteSeat: (state, action) => {
      const { payload } = action;
      const index = findIndexSeat(state.listCart, payload);
      if (index !== -1) {
        state.listCart.splice(index, 1);
        state.listSeat.forEach((row) => {
          row.danhSachGhe.forEach((seat) => {
            if (seat.soGhe === payload) {
              seat.selected = false;
            }
          });
        });
      }
    },
  },
});

export const { onHandleSelectedSeat, onHandleDeleteSeat } =
  bookingSeatSlice.actions;

export default bookingSeatSlice.reducer;

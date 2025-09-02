import { createSlice } from "@reduxjs/toolkit";

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState: {
    restaurant: null,
  },
  reducers: {
    setRestaurant: (state, action) => {
      state.restaurant = action.payload;
    },
    clearRestaurant: (state) => {
      state.restaurant = null;
    },
  },
});

export const { setRestaurant, clearRestaurant } = restaurantSlice.actions;

export const getRestaurant = (state) => state.restaurant.restaurant;

export default restaurantSlice.reducer;

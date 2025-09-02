import { createSlice } from "@reduxjs/toolkit";

// main 4 concepts:
// reducer: defines the actions, what you want to do
// actions: the outcome from reducer function
// state: the current stored data in the slice
// selectors: accesses the storage

export const basketSlice = createSlice({
  name: "basket",
  // the intial state object real name is not initial state,
  //  its name is basket
  // that is way we access the current staate by [state.basket.items]
  initialState: {
    items: [],
  },
  // reducers are actions of the basket
  reducers: {
    addToBasket: (state, actions) => {
      // keep the old items [...state.items] and add the new items [actions.payload]
      state.items = [...state.items, actions.payload];
    },
    removeFromBasket: (state, actions) => {
      console.log(`removed item id: ${actions.payload.id}`);
      const removedItemIndex = state.items.findIndex(
        (item) => item.id == actions.payload.id
      );

      if (removedItemIndex != -1) {
        state.items.splice(removedItemIndex, 1);
        console.log(`item reomved ${actions.payload}`);
      }
    },
    clearBasket: (state) => {
      state.items = [];
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToBasket, removeFromBasket, clearBasket } =
  basketSlice.actions;

// selectors
// these funciton acess the global state (which is the basket)
// and pulls the items stored in the store (the basket)

export const getItems = (state) => state.basket.items;

export const getSameItemsById = (state, id) =>
  // the basket is may be full of different dishes, may be same
  // getItem returns only the dishes of the clicked counter
  // by matching ids, other dishes of different counter excluded
  state.basket.items.filter((item) => {
    if (item.id == id) return item;
  });
export const calculateTotalPrice = (state) => {
  return state.basket.items.reduce((accumulator, item) => {
    accumulator = accumulator + item.price;
    return accumulator;
  }, 0);
};
export const getBasketLength = (state) => state.basket.items.length;
export default basketSlice.reducer;

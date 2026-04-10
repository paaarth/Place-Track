import { configureStore } from "@reduxjs/toolkit";
import placementsRed from "./slice";
export let store = configureStore({
  reducer: {
    placementsRed,
  },
});

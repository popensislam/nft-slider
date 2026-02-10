import { configureStore } from "@reduxjs/toolkit";
import { nftReducer } from "../../features/Nft/model/nftSlice";
import { useDispatch, useSelector } from "react-redux";

export const store = configureStore({
  reducer: {
    nft: nftReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

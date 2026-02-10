import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

type NftState = {
  list: NftItem[];
  loading: boolean;
  error: string | null;
};

const initialState: NftState = {
  list: [],
  loading: false,
  error: null,
};

export type NftItem = {
  id: string;
  name: string;
  symbol: string;
  asset_platform_id: string;
  contract_address: string;
};

export const fetchNfts = createAsyncThunk<NftItem[]>(
  "nft/fetchNfts",
  async () => {
    const { data } = await axios.get<NftItem[]>(
      "https://api.coingecko.com/api/v3/nfts/list",
    );
    return data;
  },
);

const nftSlice = createSlice({
  name: "nft",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(fetchNfts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNfts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNfts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load NFTs";
      }),
});

export const nftReducer = nftSlice.reducer;

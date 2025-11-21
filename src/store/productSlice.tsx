import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },
  },
});

export const { setProducts, addProduct } = productSlice.actions;
export const fetchProducts = () => async (dispatch) => {
  try {
    const response = await fetch('https://fakestoreapi.com/products?limit=20');
    const data = await response.json();
    dispatch(setProducts(data));
  } catch (error) {
    console.error(error);
  }
};

export default productSlice.reducer;
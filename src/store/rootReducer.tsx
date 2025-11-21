import { combineReducers } from 'redux';
import productsReducer  from './productSlice';
import cartReducer from './cartSlice';
import  userAuthReducer  from './userAuthSlice';

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  userAuth: userAuthReducer,
});

export default rootReducer;
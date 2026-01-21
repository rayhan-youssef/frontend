import { applyMiddleware, combineReducers, createStore } from 'redux';
import productReducer from './reducers/productReducer';
import {thunk} from 'redux-thunk';
import authReducer from './reducers/AuthReducer';
const rootReducer = combineReducers({
     productReducer,
     authReducer
});

const store = createStore( 
    rootReducer,
    applyMiddleware(thunk)
);


export default store;

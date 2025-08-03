import AppReduser from '../Reducer/Index';
import { createStore, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
const middlewares = [thunk];
// if (__DEV__) {
//     const createDebugger = require('redux-flipper').default;
//     middlewares.push(createDebugger());
//   }

export const store = createStore(AppReduser, applyMiddleware(thunk))

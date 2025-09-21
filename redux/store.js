// store.js
import { configureStore } from "@reduxjs/toolkit";
import ethPriceReducer from "./reducer";
import rootSaga from "./saga";
const createSagaMiddleware = require('redux-saga').default;

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: { blocks: ethPriceReducer },
  middleware: (gDM) =>
    gDM({ thunk: false, serializableCheck: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export default store;

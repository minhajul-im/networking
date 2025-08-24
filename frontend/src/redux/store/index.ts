import { persistStore, persistReducer } from "redux-persist";
import { configureStore, combineReducers, AnyAction } from "@reduxjs/toolkit";
import {
  createStateSyncMiddleware,
  initMessageListener,
} from "redux-state-sync";
import {
  PERSIST,
  PURGE,
  REHYDRATE,
  REGISTER,
  FLUSH,
  PAUSE,
} from "redux-persist/es/constants";

import storage from "./storage";
import ModalReducer from "../slice/edit-modal-slice";
import CartReducer from "../slice/cart-slice";
import SampleReducer from "../slice/sample-slice";

const appReducer = combineReducers({
  cart: CartReducer,
  sample: SampleReducer,
  modal: ModalReducer,
});

const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: AnyAction
) => {
  if (action.type === "RESET_STORE") state = undefined;
  return appReducer(state, action);
};

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["modal", "cart", "sample"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const syncConfig = {
  blacklist: [PERSIST, PURGE, REHYDRATE, REGISTER, FLUSH, PAUSE],
  broadcastChannelOption: { type: "localstorage" },
};

const isClient = typeof window !== "undefined";

export const makeStore = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const middleware = (getDefaultMiddleware: any) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PURGE",
          "persist/PERSIST",
          "persist/REHYDRATE",
        ],
      },
    }).concat(isClient ? createStateSyncMiddleware(syncConfig) : []);
  const store = configureStore({
    reducer: persistedReducer,
    middleware,
  });
  if (isClient) {
    initMessageListener(store);
  }
  return store;
};

export const store = makeStore();
export const persistor = persistStore(store);
export default makeStore;

export type RootStateType = ReturnType<typeof store.getState>;

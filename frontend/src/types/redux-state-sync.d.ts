declare module "redux-state-sync" {
  import { Middleware, Store } from "redux";
  export function createStateSyncMiddleware(config?: object): Middleware;
  export function initMessageListener(store: Store): void;
}

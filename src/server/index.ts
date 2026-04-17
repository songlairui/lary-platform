import { RPCHandler } from "@orpc/server/node";
import { router } from "./router";

export const handler = new RPCHandler(router);

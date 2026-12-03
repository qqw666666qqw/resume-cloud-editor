import { handleApiRequest } from "../../lib/core.mjs";

export async function onRequest(context) {
  return handleApiRequest(context.request, context.env || {});
}

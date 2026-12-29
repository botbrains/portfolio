export function isCronAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return process.env.NODE_ENV !== "production";
  const auth = request.headers.get("authorization");
  const direct = request.headers.get("x-cron-secret");
  return auth === `Bearer ${secret}` || direct === secret;
}

import { describe, expect, it } from "vitest";

import { isApiKeyError } from "../ChatErrorMessage";

describe("isApiKeyError", () => {
  it("matches API-key and auth failure messages", () => {
    expect(isApiKeyError("Incorrect API key provided")).toBe(true);
    expect(isApiKeyError("401 Unauthorized")).toBe(true);
    expect(isApiKeyError("authentication_error")).toBe(true);
    expect(isApiKeyError("invalid x-api-key header")).toBe(true);
    expect(isApiKeyError("PERMISSION_DENIED: key expired")).toBe(true);
    expect(isApiKeyError("Missing credentials for provider")).toBe(true);
  });

  it("does not match unrelated errors", () => {
    expect(isApiKeyError("connection reset by peer")).toBe(false);
    expect(isApiKeyError("model overloaded, try again later")).toBe(false);
  });

  it("handles null and undefined", () => {
    expect(isApiKeyError(null)).toBe(false);
    expect(isApiKeyError(undefined)).toBe(false);
  });
});

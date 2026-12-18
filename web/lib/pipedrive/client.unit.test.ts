/** @jest-environment node */
import { z } from "zod";
import { pipedrive, PipedriveError } from "./client";

const fetchMock = jest.fn();
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

beforeEach(() => {
  global.fetch = fetchMock;
  process.env.PIPEDRIVE_API_TOKEN = "secret-token";
  process.env.PIPEDRIVE_COMPANY_DOMAIN = "acme";
});

const idSchema = z.object({ id: z.number() });

describe("pipedrive", () => {
  it("sends the token as a header, never in the URL", async () => {
    fetchMock.mockResolvedValue(json({ success: true, data: { id: 1 } }));

    await pipedrive("v2/organizations/search", idSchema, {
      query: { term: "Acme & Co", exact_match: true },
    });

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe(
      "https://acme.pipedrive.com/api/v2/organizations/search?term=Acme+%26+Co&exact_match=true",
    );
    expect(String(url)).not.toContain("secret-token");
    expect(init.headers["x-api-token"]).toBe("secret-token");
    expect(init.method).toBe("GET");
    expect(init.body).toBeUndefined();
  });

  it("posts JSON and returns the validated data", async () => {
    fetchMock.mockResolvedValue(json({ success: true, data: { id: 42, name: "Acme" } }));

    const data = await pipedrive("v2/organizations", idSchema, {
      method: "POST",
      body: { name: "Acme" },
    });

    expect(data).toEqual({ id: 42 });
    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(init.body)).toEqual({ name: "Acme" });
  });

  it("throws with Pipedrive's error message on a failed response", async () => {
    fetchMock.mockResolvedValue(json({ success: false, error: "Unauthorized" }, 401));

    await expect(pipedrive("v2/persons", idSchema)).rejects.toMatchObject({
      name: "PipedriveError",
      status: 401,
      message: "GET v2/persons failed (401): Unauthorized",
    });
  });

  it("throws on success: false even with a 200", async () => {
    fetchMock.mockResolvedValue(json({ success: false, error: "Bad term" }));
    await expect(pipedrive("v2/persons", idSchema)).rejects.toThrow("Bad term");
  });

  it("throws when the body isn't JSON", async () => {
    fetchMock.mockResolvedValue(new Response("<html>Bad gateway</html>", { status: 502 }));
    await expect(pipedrive("v2/persons", idSchema)).rejects.toMatchObject({ status: 502 });
  });

  it("throws when data doesn't match the schema", async () => {
    fetchMock.mockResolvedValue(json({ success: true, data: { id: "not-a-number" } }));
    await expect(pipedrive("v2/persons", idSchema)).rejects.toThrow("unexpected shape");
  });

  it("wraps network failures", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    await expect(pipedrive("v2/persons", idSchema)).rejects.toThrow(PipedriveError);
  });

  it("throws before calling out when the env isn't set", async () => {
    delete process.env.PIPEDRIVE_API_TOKEN;
    await expect(pipedrive("v2/persons", idSchema)).rejects.toThrow("PIPEDRIVE_API_TOKEN");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

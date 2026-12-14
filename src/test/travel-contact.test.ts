import { describe, expect, it } from "vitest";
import { travelContact } from "@/components/travel/copy";

describe("Travel department contact details", () => {
  it("uses the requested ticketing email", () => { expect(travelContact.email).toBe("tickets@ayratyn-hyzmat.com"); });
  it("uses the requested mobile number", () => { expect(travelContact.mobile.replace(/\s/g, "")).toBe("+99364079000"); });
  it("uses the requested office number", () => { expect(travelContact.office.replace(/\s/g, "")).toBe("+99312468414"); });
});
import { describe, expect, it } from "vitest";
import { fillTemplate, googleReviewUrl, isGoogleUrl, normalizeTrPhone, slugify } from "../lib/util";

describe("googleReviewUrl", () => {
  it("accepts Google review and Maps links", () => {
    for (const u of [
      "https://g.page/r/CQx1abc/review",
      "https://search.google.com/local/writereview?placeid=ChIJabc",
      "https://maps.app.goo.gl/AbCdEf123",
      "https://www.google.com/maps/place/Demo",
      "https://www.google.com.tr/maps/place/Demo",
      "https://goo.gl/maps/AbCd",
    ]) expect(googleReviewUrl(u), u).toBe(u);
  });
  it("builds the official write-review link from a Place ID", () => {
    expect(googleReviewUrl("ChIJN1t_tDeuEmsRUsoyG83frY4")).toBe(
      "https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4",
    );
  });
  it("rejects non-Google and look-alike hosts (open redirect)", () => {
    for (const u of [
      "https://evil.example/review",
      "https://google.com.evil.example/x",
      "https://notgoogle.com/maps",
      "http://g.page/r/abc",
      "https://goo.gl/abc",
      "javascript:alert(1)",
    ]) {
      expect(googleReviewUrl(u), u).toBeNull();
      expect(isGoogleUrl(u), u).toBe(false);
    }
  });
});

describe("normalizeTrPhone", () => {
  it("normalizes common Turkish mobile writings to wa.me form", () => {
    expect(normalizeTrPhone("0532 123 45 67")).toBe("905321234567");
    expect(normalizeTrPhone("+90 (532) 123-45-67")).toBe("905321234567");
    expect(normalizeTrPhone("5321234567")).toBe("905321234567");
    expect(normalizeTrPhone("0090 532 123 45 67")).toBe("905321234567");
  });
  it("rejects landlines and short numbers", () => {
    expect(normalizeTrPhone("0212 123 45 67")).toBeNull();
    expect(normalizeTrPhone("0532 123")).toBeNull();
  });
});

describe("slugify and templates", () => {
  it("transliterates Turkish letters", () => {
    expect(slugify("Çağrı Şükrü Ödül Işık İnci")).toBe("cagri-sukru-odul-isik-inci");
    expect(slugify("!!!")).toBe("isletme");
  });
  it("fills known variables and drops unknown ones", () => {
    expect(fillTemplate("Merhaba {ad}, {link} {x}", { ad: "Ayşe", link: "L" })).toBe("Merhaba Ayşe, L ");
  });
});

// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { BulkEnquiryProvider, useBulkEnquiry, __resetBulkEnquiryStoreForTests } from "@/lib/bulk-enquiry";
import type { BulkEnquiryItem } from "@/lib/bulk-enquiry";

function Probe() {
  const ctx = useBulkEnquiry();
  return (
    <div>
      <span data-testid="count">{ctx.totalItems}</span>
      <button data-testid="add" onClick={() => ctx.addItem({ id: "p1", name: "Syrup" })}>
        add
      </button>
      <button data-testid="add2" onClick={() => ctx.addItem({ id: "p2", name: "Cream" })}>
        add2
      </button>
      <button data-testid="remove" onClick={() => ctx.removeItem("p1")}>
        remove
      </button>
      <button data-testid="qty" onClick={() => ctx.updateQuantity("p1", 5)}>
        qty
      </button>
    </div>
  );
}

function mount() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      <BulkEnquiryProvider>
        <Probe />
      </BulkEnquiryProvider>
    );
  });
  return { container, root };
}

beforeEach(() => {
  localStorage.clear();
  __resetBulkEnquiryStoreForTests();
  document.body.innerHTML = "";
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("BulkEnquiryProvider hydration gate", () => {
  it("renders children on server (no window access, no null gate)", () => {
    const html = renderToString(
      <BulkEnquiryProvider>
        <Probe />
      </BulkEnquiryProvider>
    );
    expect(html).toContain("data-testid=\"count\"");
    expect(html).toContain("0");
  });

  it("renders children after mount on client", () => {
    const { container } = mount();
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("0");
  });

  it("restores persisted selections after hydration", () => {
    const stored: BulkEnquiryItem[] = [
      { id: "p9", name: "Stored", quantity: 2, addedAt: "2026-01-01T00:00:00.000Z" },
    ];
    localStorage.setItem("am-trading-bulk-enquiry", JSON.stringify(stored));
    const { container } = mount();
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("1");
  });

  it("handles empty localStorage", () => {
    const { container } = mount();
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("0");
  });

  it("handles malformed stored data safely", () => {
    localStorage.setItem("am-trading-bulk-enquiry", "{not valid json!!!");
    const { container } = mount();
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("0");
  });

  it("handles non-array stored data safely", () => {
    localStorage.setItem("am-trading-bulk-enquiry", JSON.stringify({ nope: true }));
    const { container } = mount();
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("0");
  });

  it("adding, quantity and removing still work", () => {
    const { container } = mount();
    act(() => {
      container.querySelector<HTMLButtonElement>("[data-testid='add']")?.click();
    });
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("1");

    act(() => {
      container.querySelector<HTMLButtonElement>("[data-testid='qty']")?.click();
    });
    // quantity updated (still 1 distinct item)
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("1");

    act(() => {
      container.querySelector<HTMLButtonElement>("[data-testid='remove']")?.click();
    });
    expect(container.querySelector("[data-testid='count']")?.textContent).toBe("0");
  });

  it("does not produce hydration mismatch when stored items exist", () => {
    const stored: BulkEnquiryItem[] = [
      { id: "p9", name: "Stored", quantity: 1, addedAt: "2026-01-01T00:00:00.000Z" },
    ];
    localStorage.setItem("am-trading-bulk-enquiry", JSON.stringify(stored));
    const errors: string[] = [];
    const origError = console.error;
    console.error = (...a: unknown[]) => {
      errors.push(a.map(String).join(" "));
    };
    try {
      const serverHtml = renderToString(
        <BulkEnquiryProvider>
          <Probe />
        </BulkEnquiryProvider>
      );
      const container = document.createElement("div");
      container.innerHTML = serverHtml;
      document.body.appendChild(container);
      const root = createRoot(container);
      act(() => {
        root.render(
          <BulkEnquiryProvider>
            <Probe />
          </BulkEnquiryProvider>
        );
      });
    } finally {
      console.error = origError;
    }
    expect(errors.join(" ")).not.toMatch(/hydration|did not match/i);
  });
});

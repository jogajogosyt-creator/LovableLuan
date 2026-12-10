import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useOfferInvitation } from "@/hooks/use-offer-invitation";
import { offers } from "@/lib/offers";

describe("Invitation without pressure", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  it("appears after 8 seconds, not before", () => {
    const { result } = renderHook(useOfferInvitation);
    act(() => vi.advanceTimersByTime(7999));
    expect(result.current.open).toBe(false);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.open).toBe(true);
  });
  it("does not reopen after closing, even on exit intent", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { result } = renderHook(useOfferInvitation);
    act(() => vi.advanceTimersByTime(8000));
    act(() => result.current.dismiss());
    act(() => {
      document.dispatchEvent(new MouseEvent("mouseout", { clientY: 0, relatedTarget: null }));
      vi.advanceTimersByTime(16000);
    });
    expect(result.current.open).toBe(false);
    vi.restoreAllMocks();
  });
  it("shows for desktop exit intent and not again on the timer", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { result } = renderHook(useOfferInvitation);
    act(() =>
      document.dispatchEvent(new MouseEvent("mouseout", { clientY: 0, relatedTarget: null })),
    );
    expect(result.current.open).toBe(true);
    act(() => result.current.dismiss());
    act(() => vi.advanceTimersByTime(8000));
    expect(result.current.open).toBe(false);
    vi.restoreAllMocks();
  });
  it("keeps the agreed prices and the checkout links provided by the owner", () => {
    expect(offers.basic.price).toBe("10,00");
    expect(offers.complete.price).toBe("19,90");
    expect(offers.basic.checkoutUrl).toBe("https://pay.cakto.com.br/m3cpx6a_1440212");
    expect(offers.complete.checkoutUrl).toBe("https://pay.cakto.com.br/sh39pqi_1440255");
  });
});

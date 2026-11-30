import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useSkyParallax } from "@/hooks/useSkyParallax";

const Probe = () => {
    useSkyParallax();
    return null;
};
const root = document.documentElement;
const v = (name: string) => root.style.getPropertyValue(name);

afterEach(() => {
    window.scrollY = 0;
    ["--sky-far", "--sky-mid", "--sky-near"].forEach((n) => root.style.removeProperty(n));
});

describe("useSkyParallax", () => {
    it("moves the far layer more than the near one, in whole pixels", async () => {
        render(<Probe />);
        expect(v("--sky-far")).toBe("0px");
        await act(async () => {
            Object.defineProperty(window, "scrollY", { value: 301, configurable: true, writable: true });
            window.dispatchEvent(new Event("scroll"));
            await new Promise((r) => requestAnimationFrame(() => r(null)));
        });
        expect(v("--sky-far")).toBe("151px");
        expect(v("--sky-mid")).toBe("90px");
        expect(v("--sky-near")).toBe("45px");
    });

    it("stops past the first screenful", async () => {
        render(<Probe />);
        await act(async () => {
            Object.defineProperty(window, "scrollY", { value: 5000, configurable: true, writable: true });
            window.dispatchEvent(new Event("scroll"));
            await new Promise((r) => requestAnimationFrame(() => r(null)));
        });
        expect(v("--sky-far")).toBe("450px");
    });
});

import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Community from "@/pages/Community";
import Events from "@/pages/Events";
import HomePage from "@/pages/Index";
import Learn from "@/pages/Learn";
import NotFound from "@/pages/NotFound";
import Team from "@/pages/Team";

// The home and events routes both fetch /api/events (via ProofStrip and
// useEvents). Left unstubbed, jsdom falls through to Node's fetch with a
// relative URL, which rejects — noise that has nothing to do with these
// smoke assertions.
beforeEach(() => {
    vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [] }),
    );
});

afterEach(() => {
    vi.unstubAllGlobals();
});

const renderRoute = (route: string) => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    });
    render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={[route]}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/learn" element={<Learn />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>,
    );
};

describe("route smoke tests", () => {
    it("renders home route", () => {
        renderRoute("/");
        expect(screen.getByRole("heading", { name: /Build cloud skills/i })).toBeInTheDocument();
    });

    it("renders community route", () => {
        renderRoute("/community");
        expect(screen.getByRole("heading", { name: /Built by students/i })).toBeInTheDocument();
    });

    it("renders team route", () => {
        renderRoute("/team");
        expect(screen.getByRole("heading", { level: 1, name: /Meet the team/i })).toBeInTheDocument();
    });

    it("renders events route", () => {
        renderRoute("/events");
        expect(screen.getByRole("heading", { name: /Upcoming/i })).toBeInTheDocument();
    });

    it("renders learn route", () => {
        renderRoute("/learn");
        expect(screen.getByRole("heading", { name: /Your path to/i })).toBeInTheDocument();
    });

    it("renders not found fallback", () => {
        renderRoute("/missing");
        expect(screen.getByRole("heading", { name: /Page not/i })).toBeInTheDocument();
    });
});

import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CommunityPage from "@/pages/Community";
import { JOIN_CHANNELS } from "@/data/joinChannels";
import { renderWithRouter } from "../test-utils";
import { TEAM_MEMBERS } from "../fixtures";

// /community replaces /about; the full team is on /team (see Team.test.tsx).
describe("Community page", () => {
    it("renders the page heading", () => {
        renderWithRouter(<CommunityPage />);
        expect(screen.getByRole("heading", { level: 1, name: /Built by students/i })).toBeInTheDocument();
    });

    it("explains what the club does", () => {
        renderWithRouter(<CommunityPage />);
        for (const title of ["Hands-on workshops", "Industry networking", "Certification prep", "Professional development"]) {
            expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
        }
        expect(screen.queryByText(/badge progression/i)).not.toBeInTheDocument();
    });

    it("shows each What-we-do card with a recent event's flyer and a link to past events", () => {
        renderWithRouter(<CommunityPage />);
        const section = screen.getByRole("region", { name: "What we do" });
        const cards = within(section).getAllByRole("listitem");
        expect(cards).toHaveLength(4);
        cards.forEach((card) => expect(card.querySelector("img")?.getAttribute("src")).toMatch(/\.webp/));
        expect(within(section).getByRole("link", { name: /See all past events/ })).toHaveAttribute("href", "/events");
    });

    it("includes Ways to join with every channel", () => {
        renderWithRouter(<CommunityPage />);
        const section = screen.getByRole("region", { name: "Ways to join" });
        for (const channel of JOIN_CHANNELS) {
            expect(within(section).getByRole("link", { name: new RegExp(channel.action) })).toHaveAttribute("href", channel.href);
        }
    });

    it("keeps the program note and disclaimer", () => {
        renderWithRouter(<CommunityPage />);
        expect(screen.getByText("AWS Student Builder Groups program")).toBeInTheDocument();
        expect(screen.getByText(/not an Amazon employee organization/i, { selector: "p" })).toBeInTheDocument();
    });
    it("shows a team teaser with every officer's headshot and a Meet the team button", () => {
        const { container } = renderWithRouter(<CommunityPage />);
        expect(container.querySelector("#team")).not.toBeNull();
        const officers = screen.getByRole("list", { name: "Officers" });
        TEAM_MEMBERS.forEach(({ name }) => expect(within(officers).getByRole("img", { name })).toBeInTheDocument());
        expect(screen.getByRole("link", { name: /Meet the team/ })).toHaveAttribute("href", "/team");
    });
});

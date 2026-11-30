import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TeamPage from "@/pages/Team";
import { renderWithRouter } from "../test-utils";
import { TEAM_MEMBERS } from "../fixtures";

describe("Team page", () => {
    it("shows every officer with headshot and LinkedIn link", () => {
        renderWithRouter(<TeamPage />);
        expect(screen.getByRole("heading", { level: 1, name: /Meet the team/ })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Officers" })).toBeInTheDocument();
        TEAM_MEMBERS.forEach(({ name, linkedinUrl }) => {
            expect(screen.getByText(name)).toBeInTheDocument();
            expect(screen.getByRole("img", { name })).toBeInTheDocument();
            const link = screen.getByRole("link", { name: `Visit ${name}'s LinkedIn profile` });
            expect(link).toHaveAttribute("href", linkedinUrl);
            expect(link).toHaveAttribute("rel", "noopener noreferrer");
        });
    });

    it("flips an officer card to player stats and back", () => {
        renderWithRouter(<TeamPage />);
        const flip = screen.getByRole("button", { name: "Perry's player stats" });
        expect(flip).toHaveAttribute("aria-expanded", "false");
        fireEvent.click(flip);

        expect(screen.getByText("Favorite AWS service")).toBeInTheDocument();
        expect(screen.getByText("CodePipeline and CodeDeploy")).toBeInTheDocument();
        // The front face (and its LinkedIn link) is gone while flipped.
        expect(screen.queryByRole("link", { name: "Visit Perry Takyi's LinkedIn profile" })).not.toBeInTheDocument();

        const back = screen.getByRole("button", { name: "Back to profile" });
        expect(back).toHaveAttribute("aria-expanded", "true");
        fireEvent.click(back);
        expect(screen.getByRole("link", { name: "Visit Perry Takyi's LinkedIn profile" })).toBeInTheDocument();
    });

    it("hides the favorite-service row when an officer has not shared one", () => {
        renderWithRouter(<TeamPage />);
        fireEvent.click(screen.getByRole("button", { name: "Hiab's player stats" }));
        expect(screen.getByText(/comedy movies/)).toBeInTheDocument();
        expect(screen.queryByText("Favorite AWS service")).not.toBeInTheDocument();
    });

    it("lists both faculty advisors with headshot, email and phone", () => {
        renderWithRouter(<TeamPage />);
        expect(screen.getByRole("heading", { name: "Faculty advisors" })).toBeInTheDocument();
        for (const [name, email, phone] of [
            ["Dr. Suresh Peddoju", "speddoju@central.uh.edu", "713-743-3898"],
            ["Dr. José C. Martínez", "jcmartinez34@uh.edu", "713-743-6756"],
        ]) {
            expect(screen.getByRole("img", { name })).toBeInTheDocument();
            expect(screen.getByRole("link", { name: email })).toHaveAttribute("href", `mailto:${email}`);
            expect(screen.getByRole("link", { name: phone })).toHaveAttribute("href", `tel:+1${phone.replace(/-/g, "")}`);
        }
    });

    it("lists Dr. Martínez first, then Dr. Peddoju", () => {
        renderWithRouter(<TeamPage />);
        const martinez = screen.getByText("Dr. José C. Martínez");
        const peddoju = screen.getByText("Dr. Suresh Peddoju");
        expect(martinez.compareDocumentPosition(peddoju) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("puts the faculty advisors below the officers", () => {
        renderWithRouter(<TeamPage />);
        const officers = screen.getByRole("heading", { name: "Officers" });
        const advisors = screen.getByRole("heading", { name: "Faculty advisors" });
        expect(officers.compareDocumentPosition(advisors) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
});

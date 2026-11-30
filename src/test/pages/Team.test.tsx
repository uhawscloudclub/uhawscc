import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TeamPage from "@/pages/Team";
import { renderWithRouter } from "../test-utils";
import { TEAM_MEMBERS } from "../fixtures";

describe("Team page", () => {
    it("shows every officer with headshot and LinkedIn link", () => {
        renderWithRouter(<TeamPage />);
        expect(screen.getByRole("heading", { level: 1, name: /Meet the team/ })).toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Faculty advisors" })).not.toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Fall 2026 Officers" })).toBeInTheDocument();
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

    it("shows each officer's favorite AWS service on the back of their card", () => {
        renderWithRouter(<TeamPage />);
        for (const [first, service] of [
            ["Hiab", "SQS and Lambda"],
            ["Quincy", "EC2"],
            ["Ananya", "S3"],
            ["Charles", "Lambda and CloudFormation"],
            ["Abdul", "RDS and NAT Gateways"],
            ["Kdi", "Bedrock"],
        ]) {
            fireEvent.click(screen.getByRole("button", { name: `${first}'s player stats` }));
            expect(screen.getByText(service)).toBeInTheDocument();
            fireEvent.click(screen.getByRole("button", { name: "Back to profile" }));
        }
    });

    it("lists Kdi Dornelly, Treasurer, with her LinkedIn", () => {
        renderWithRouter(<TeamPage />);
        expect(screen.getByRole("img", { name: "Kdi Dornelly" })).toBeInTheDocument();
        expect(screen.getByText("Treasurer")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Visit Kdi Dornelly's LinkedIn profile" })).toHaveAttribute("href", "https://www.linkedin.com/in/kdi-dornelly/");
    });

});

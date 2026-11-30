import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, beforeEach } from "vitest";
import LearningPathsPage from "@/pages/Learn";
import { FREE_RESOURCES } from "@/data/learnResources";
import { renderWithRouter } from "../test-utils";
import { RESOURCE_LINKS } from "../fixtures";

const COMPLETE_PROGRESS_KEY = "uh_aws_cc_progress_ccp_v1";
const COMPLETE_PROGRESS_VALUE = JSON.stringify([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);

describe("Learn page (Cloud Practitioner path + free resources)", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    const expectedResourceOrder = [
        "Create your AWS Builder Center account",
        "Sign up for AWS Student Rewards",
        "AWS CCP Certification Page",
        "Official Exam Guide PDF (CLF-C02)",
        "AWS Cloud Practitioner Essentials",
        "AWS Cloud Quest: Cloud Practitioner",
        "AWS Free Tier: Create Your Account",
        "Exam Prep Plan: CLF-C02",
        "Official Practice Exam (CLF-C02)",
        "Cloud Practitioner Training Hub",
    ] as const;

    it("renders the page heading", () => {
        renderWithRouter(<LearningPathsPage />);
        expect(screen.getByRole("heading", { name: /Your path to/i })).toBeInTheDocument();
    });

    it("renders at least one Skill Builder resource link", () => {
        renderWithRouter(<LearningPathsPage />);
        const sbLinks = screen
            .getAllByRole("link", { name: /^Open .+ \(opens in a new tab\)$/ })
            .filter((l) => l.getAttribute("href")?.includes("skillbuilder.aws"));
        expect(sbLinks.length).toBeGreaterThan(0);
    });

    it("renders resources in beginner-first order, setup steps first", () => {
        renderWithRouter(<LearningPathsPage />);
        const names = screen.getAllByRole("checkbox").map((box) => box.closest("div")?.querySelector("label")?.textContent ?? "");
        expectedResourceOrder.forEach((label, i) => {
            expect(names[i]).toContain(label);
        });
    });

    it("includes upcoming certifications locked section", () => {
        renderWithRouter(<LearningPathsPage />);
        expect(screen.getByText(/What's next/i)).toBeInTheDocument();
    });

    it("uses updated practice exam URL", () => {
        renderWithRouter(<LearningPathsPage />);

        const practiceExamOpenLink = screen
            .getAllByRole("link", { name: /^Open .+ \(opens in a new tab\)$/ })
            .find((link) => link.getAttribute("href") === RESOURCE_LINKS["Official Practice Exam (CLF-C02)"]);

        expect(practiceExamOpenLink).toBeDefined();
        expect(practiceExamOpenLink).toHaveAttribute("target", "_blank");
        expect(practiceExamOpenLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("links Start on Skill Builder CTA correctly", () => {
        renderWithRouter(<LearningPathsPage />);
        const link = screen.getByRole("link", { name: /Start on Skill Builder/i });
        expect(link).toHaveAttribute("href", RESOURCE_LINKS["AWS Cloud Practitioner Essentials"]);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("links Schedule Exam CTA correctly", () => {
        renderWithRouter(<LearningPathsPage />);
        const link = screen.getByRole("link", { name: /Schedule Exam/i });
        expect(link).toHaveAttribute("href", RESOURCE_LINKS["AWS CCP Certification Page"]);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("shows the full green completion state at 100 percent", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, COMPLETE_PROGRESS_VALUE);

        renderWithRouter(<LearningPathsPage />);

        const progressBar = screen.getByRole("progressbar", { name: /learning path completion/i });

        expect(progressBar).toHaveAttribute("aria-valuenow", "100");
        expect(screen.getByText("100%")).toBeInTheDocument();
    });

    it("uses native checkboxes named after each resource", () => {
        renderWithRouter(<LearningPathsPage />);
        const boxes = screen.getAllByRole("checkbox");
        expect(boxes).toHaveLength(expectedResourceOrder.length);
        boxes.forEach((box) => expect(box.tagName).toBe("INPUT"));
        expect(screen.getByRole("checkbox", { name: /AWS Cloud Practitioner Essentials/ })).not.toBeChecked();
        // Checklist rows are checkboxes, not toggle buttons (the path quiz and the nav sound toggle aside).
        const toggles = screen.queryAllByRole("button", { pressed: false }).filter((b) => !b.closest("#path-quiz, nav"));
        expect(toggles).toHaveLength(0);
    });

    it("gives every Open link a distinct accessible name", () => {
        renderWithRouter(<LearningPathsPage />);
        const names = screen
            .getAllByRole("link", { name: /^Open .+ \(opens in a new tab\)$/ })
            .map((link) => link.getAttribute("aria-label"));
        expect(new Set(names).size).toBe(names.length);
    });

    it("saves a checked item under the existing progress key", () => {
        renderWithRouter(<LearningPathsPage />);
        const box = screen.getByRole("checkbox", { name: /AWS CCP Certification Page/ });

        fireEvent.click(box);

        expect(box).toBeChecked();
        expect(JSON.parse(localStorage.getItem(COMPLETE_PROGRESS_KEY) ?? "[]")).toEqual([0]);
    });

    it("puts the two setup steps first, with the club's Builder Center link and Student Rewards", () => {
        renderWithRouter(<LearningPathsPage />);
        expect(screen.getByRole("link", { name: "Open Create your AWS Builder Center account (opens in a new tab)" })).toHaveAttribute(
            "href",
            "https://bit.ly/4pN9Aqs",
        );
        expect(screen.getByRole("link", { name: "Open Sign up for AWS Student Rewards (opens in a new tab)" })).toHaveAttribute(
            "href",
            "https://builder.aws.com/student-rewards",
        );
    });

    it("restores progress saved before this change (same key, same format)", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, JSON.stringify([0, 2]));
        renderWithRouter(<LearningPathsPage />);

        expect(screen.getByRole("checkbox", { name: /AWS CCP Certification Page/ })).toBeChecked();
        expect(screen.getByRole("checkbox", { name: /AWS Cloud Practitioner Essentials/ })).toBeChecked();
        expect(screen.getByRole("checkbox", { name: /Official Exam Guide/ })).not.toBeChecked();
    });

    it("with no progress, the next-step card says Start here and points at the first resource", () => {
        renderWithRouter(<LearningPathsPage />);
        const card = screen.getByRole("region", { name: "Start here" });
        expect(card).toHaveTextContent("Create your AWS Builder Center account");
        expect(screen.getByRole("link", { name: /^Open next step: Create your AWS Builder Center account/ })).toHaveAttribute(
            "href",
            "https://bit.ly/4pN9Aqs",
        );
    });

    it("with some progress, offers to continue at the first unchecked resource in path order", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, JSON.stringify([8, 9, 0, 1, 2]));
        renderWithRouter(<LearningPathsPage />);
        const card = screen.getByRole("region", { name: "Continue where you left off" });
        expect(card).toHaveTextContent("AWS Cloud Quest: Cloud Practitioner");
    });

    it("hides the next-step card once everything is done", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, COMPLETE_PROGRESS_VALUE);
        renderWithRouter(<LearningPathsPage />);
        expect(screen.queryByRole("region", { name: /Continue where you left off|Start here/ })).not.toBeInTheDocument();
    });

    it("Jump to it moves focus to that resource's checkbox", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, JSON.stringify([8]));
        Element.prototype.scrollIntoView = () => {};
        renderWithRouter(<LearningPathsPage />);
        fireEvent.click(screen.getByRole("button", { name: /Jump to it/ }));
        expect(screen.getByRole("checkbox", { name: /Sign up for AWS Student Rewards/ })).toHaveFocus();
    });

    it("shows done/total for each step", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, JSON.stringify([8, 0, 1, 2]));
        renderWithRouter(<LearningPathsPage />);
        expect(screen.getAllByText("1/2")).toHaveLength(2); // Get Set Up, Learn the Fundamentals
        expect(screen.getByText("2/2")).toBeInTheDocument(); // Get Oriented
        expect(screen.getByText("0/1")).toBeInTheDocument(); // Get Hands-On
        expect(screen.getByText("0/3")).toBeInTheDocument(); // Prep & Practice
    });

    it("lists the free resources (formerly /resources) with working links", () => {
        renderWithRouter(<LearningPathsPage />);
        const section = screen.getByRole("region", { name: "Free resources" });
        expect(section).toHaveAttribute("id", "free-resources");
        for (const r of FREE_RESOURCES) {
            const link = screen.getByRole("link", { name: new RegExp(`^${r.cta}`) });
            expect(link).toHaveAttribute("href", r.href);
            expect(link).toHaveAttribute("rel", "noopener noreferrer");
        }
        expect(screen.getByRole("link", { name: /^Open the student hub/ })).toHaveAttribute(
            "href",
            "https://builder.aws.com/learn/students",
        );
    });

    it("shows a level-up toast and the First Step badge when a level is cleared by the visitor", () => {
        renderWithRouter(<LearningPathsPage />);
        expect(screen.queryByTestId("pixel-toast")).not.toBeInTheDocument();
        fireEvent.click(screen.getByRole("checkbox", { name: /Builder Center account/ }));
        fireEvent.click(screen.getByRole("checkbox", { name: /Student Rewards/ }));
        // First Step (from the first check) shows first; the level-up is queued behind it.
        expect(screen.getByTestId("pixel-toast")).toHaveTextContent("First Step");
        fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
        expect(screen.getByTestId("pixel-toast")).toHaveTextContent("1 of 5 levels cleared");
        expect(screen.getByTestId("pixel-toast")).toHaveTextContent("Cleared: Get Set Up");
    });

    it("does not toast for progress loaded from storage", () => {
        localStorage.setItem(COMPLETE_PROGRESS_KEY, JSON.stringify([8, 9, 0, 1]));
        renderWithRouter(<LearningPathsPage />);
        expect(screen.queryByTestId("pixel-toast")).not.toBeInTheDocument();
    });

    it("shows free resources as icon cards, without the AWS Academy voucher form", () => {
        renderWithRouter(<LearningPathsPage />);
        const section = screen.getByRole("region", { name: "Free resources" });
        const cards = section.querySelectorAll("li");
        expect(cards).toHaveLength(FREE_RESOURCES.length);
        cards.forEach((card) => expect(card.querySelector(".px-tile svg")).not.toBeNull());
        expect(screen.queryByText(/Free Exam Vouchers/)).not.toBeInTheDocument();
    });

    it("marks the XP block a check just filled, for the fill + sparkle", () => {
        renderWithRouter(<LearningPathsPage />);
        const bar = screen.getByRole("progressbar", { name: "Learning path completion" });
        expect(bar.querySelector(".is-new")).toBeNull();
        fireEvent.click(screen.getByRole("checkbox", { name: /Builder Center account/ }));
        expect(bar.querySelectorAll("span")[0]).toHaveClass("is-on", "is-new");
    });
});

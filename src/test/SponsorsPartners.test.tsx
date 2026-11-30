import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SponsorsPartners from "@/components/SponsorsPartners";
import ContactPage from "@/pages/Contact";
import { renderWithRouter } from "./test-utils";

const logo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";
const sponsors = [{ name: "Acme Cloud", url: "https://acme.example", logo }];
const orgs = [{ name: "Coding Club", url: "https://club.example", logo }];

describe("SponsorsPartners", () => {
    it("links each logo to the organization's website in a new tab", () => {
        renderWithRouter(<SponsorsPartners sponsors={sponsors} orgs={orgs} />);
        const section = screen.getByRole("region", { name: "Sponsors & partners" });
        expect(within(section).getByRole("heading", { name: "Sponsors" })).toBeInTheDocument();
        expect(within(section).getByRole("heading", { name: "Student org partners" })).toBeInTheDocument();
        const link = within(section).getByRole("link", { name: /Acme Cloud/ });
        expect(link).toHaveAttribute("href", "https://acme.example");
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("leaves out an empty group but keeps the Partner with us card", () => {
        renderWithRouter(<SponsorsPartners sponsors={[]} orgs={orgs} />);
        expect(screen.queryByRole("heading", { name: "Sponsors" })).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: /Get in touch/ })).toHaveAttribute("href", "/contact?intent=partner");
    });

    it("renders nothing on the homepage until there is a partner", () => {
        const { container } = renderWithRouter(<SponsorsPartners sponsors={[]} orgs={[]} hideWhenEmpty />);
        expect(container).toBeEmptyDOMElement();
    });

    it("opens the contact form with the partner quest already chosen", () => {
        renderWithRouter(<ContactPage />, { initialRoute: "/contact?intent=partner" });
        expect(screen.getByLabelText("Speaking, sponsoring, or partnering")).toBeChecked();
    });

    it("ignores an unknown intent", () => {
        renderWithRouter(<ContactPage />, { initialRoute: "/contact?intent=nope" });
        expect(screen.getAllByRole("radio").every((r) => !(r as HTMLInputElement).checked)).toBe(true);
    });
});

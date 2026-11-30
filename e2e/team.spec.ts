import { test, expect } from "@playwright/test";
import { TEAM_MEMBERS } from "../src/test/fixtures";

test.describe("Team page (/team)", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/team");
    });

    test("all six team member names are visible", async ({ page }) => {
        for (const { name } of TEAM_MEMBERS) {
            await expect(page.getByText(name)).toBeVisible();
        }
    });

    test("each LinkedIn link has the correct aria-label and href", async ({
        page,
    }) => {
        for (const { name, linkedinUrl } of TEAM_MEMBERS) {
            const link = page.getByRole("link", {
                name: `Visit ${name}'s LinkedIn profile`,
            });
            await expect(link).toHaveAttribute("href", linkedinUrl);
            await expect(link).toHaveAttribute("target", "_blank");
        }
    });

    test("faculty advisors are on the Contact page", async ({ page }) => {
        await page.goto("/contact");
        await expect(page.getByRole("heading", { name: "Faculty advisors" })).toBeVisible();
    });

    test("/community links here with Meet the team", async ({ page }) => {
        await page.goto("/community");
        await page.getByRole("link", { name: /Meet the team/ }).click();
        await expect(page).toHaveURL(/\/team$/);
    });
});

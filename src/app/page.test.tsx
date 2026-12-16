import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

test("the home page has a visible main heading", () => {
  render(<Home />);

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
});

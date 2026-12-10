import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppRoutes } from "./app";

function healthyResponse(): Response {
  return new Response(
    JSON.stringify({
      status: "ok",
      service: "staymanage-api",
      timestamp: "2026-12-10T00:00:00.000Z",
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("StayManage application shell", () => {
  it("renders the foundation overview and its service checklist", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => healthyResponse()));

    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(await screen.findByRole("heading", { name: /a clearer way to manage stays/i })).toBeInTheDocument();
    expect(screen.getByText("Foundation checklist")).toBeInTheDocument();
    expect(await screen.findAllByText("API operational")).not.toHaveLength(0);
  });

  it("navigates to system status from the main navigation", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async () => healthyResponse()));
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );
    await user.click(screen.getAllByRole("link", { name: "System status" })[0]!);

    expect(await screen.findByRole("heading", { name: "System status" })).toBeInTheDocument();
    expect(await screen.findByText("Database operational")).toBeInTheDocument();
  });

  it("shows a clear state when the API health check fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));

    render(
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getAllByRole("status").some((element) => element.textContent?.includes("API unavailable"))).toBe(
        true,
      );
    });
  });
});

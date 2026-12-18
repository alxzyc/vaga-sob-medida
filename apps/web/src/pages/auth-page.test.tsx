import {
  fireEvent,
  render,
  screen,
  waitFor,
  cleanup,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { m } from "../messages";
const api = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
  signOut: vi.fn(),
}));
vi.mock("../lib", () => ({ supabase: { auth: api } }));
vi.mock("../auth", () => ({
  useAuth: () => ({
    session: null,
    loading: false,
    recovery: false,
    error: false,
  }),
}));
import AuthPage from "./auth-page";
afterEach(cleanup);
beforeEach(() => {
  vi.resetAllMocks();
});
describe("authentication forms", () => {
  it("rejects invalid registration without calling the provider", async () => {
    render(
      <MemoryRouter>
        <AuthPage mode="signup" />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole("button", { name: m.signup }));
    expect(await screen.findByText(m.emailInvalid)).toBeInTheDocument();
    expect(screen.getByText(m.passwordInvalid)).toBeInTheDocument();
    expect(api.signUp).not.toHaveBeenCalled();
  });
  it("shows verification instructions after registration", async () => {
    api.signUp.mockResolvedValue({ error: null });
    render(
      <MemoryRouter>
        <AuthPage mode="signup" />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(m.email), {
      target: { value: "person@example.com" },
    });
    fireEvent.change(screen.getByLabelText(m.password), {
      target: { value: "test-passphrase-12" },
    });
    fireEvent.click(screen.getByRole("button", { name: m.signup }));
    expect(await screen.findByRole("status")).toHaveTextContent(m.verify);
    expect(api.signUp).toHaveBeenCalledTimes(1);
  });
  it("hides provider errors and preserves input on failure", async () => {
    api.signInWithPassword.mockRejectedValue(
      new Error("secret internal detail"),
    );
    render(
      <MemoryRouter>
        <AuthPage />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(m.email), {
      target: { value: "person@example.com" },
    });
    fireEvent.change(screen.getByLabelText(m.password), {
      target: { value: "test-passphrase-12" },
    });
    fireEvent.click(screen.getByRole("button", { name: m.signin }));
    expect(await screen.findByRole("alert")).toHaveTextContent(m.invalid);
    expect(
      screen.queryByText("secret internal detail"),
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText(m.email)).toHaveValue("person@example.com");
  });
  it("uses a generic recovery acknowledgement", async () => {
    api.resetPasswordForEmail.mockResolvedValue({ error: null });
    render(
      <MemoryRouter>
        <AuthPage mode="reset" />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(m.email), {
      target: { value: "person@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: m.reset }));
    await waitFor(() => expect(api.resetPasswordForEmail).toHaveBeenCalled());
    expect(await screen.findByRole("status")).toHaveTextContent(m.sent);
  });
  it("does not accept a password update without a recovery session", () => {
    render(
      <MemoryRouter>
        <AuthPage mode="update" />
      </MemoryRouter>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent(m.expired);
    expect(
      screen.queryByRole("button", { name: m.update }),
    ).not.toBeInTheDocument();
  });
});

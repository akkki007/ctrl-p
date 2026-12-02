import { create } from 'zustand';
import type { Customer } from '@shared/account';
import { api } from '../lib/api';

interface AuthState {
  user: Customer | null;
  /** False until the server has said whether someone is signed in. */
  checked: boolean;
  /** True while the log-in popup is open. */
  prompting: boolean;
  load: () => Promise<void>;
  /** Resolves true once signed in (showing the popup if needed), false if the popup is closed. */
  requireAuth: () => Promise<boolean>;
  signedIn: (user: Customer) => void;
  cancel: () => void;
  logout: () => Promise<void>;
}

let loading: Promise<void> | null = null;
let waiting: ((ok: boolean) => void)[] = [];
const settle = (ok: boolean) => {
  waiting.forEach(resolve => resolve(ok));
  waiting = [];
};

export const useAuth = create<AuthState>()((set, get) => ({
  user: null,
  checked: false,
  prompting: false,

  load() {
    if (get().checked) return Promise.resolve();
    loading ??= api.me()
      // Unreachable server: treat as signed out; the popup reports the problem when submitted.
      .then(r => r.user, () => null)
      .then(user => { set({ user, checked: true }); loading = null; });
    return loading;
  },

  async requireAuth() {
    await get().load();
    if (get().user) return true;
    set({ prompting: true });
    return new Promise<boolean>(resolve => waiting.push(resolve));
  },

  signedIn(user) {
    set({ user, checked: true, prompting: false });
    settle(true);
  },

  cancel() {
    set({ prompting: false });
    settle(false);
  },

  async logout() {
    await api.logout();
    // Checkout remembers the last delivery details; don't leave them for the next person.
    localStorage.removeItem('tpm-customer');
    set({ user: null });
  },
}));

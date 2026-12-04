import type { Address, Customer, CustomerOrder } from '@shared/account';
import type { CreateOrderPayload, OrderRecord } from '@shared/types';

export interface AddressGuess { address1: string; address2: string; city: string; state: string; postalCode: string; country: string }
export interface PincodeInfo { postalCode: string; city: string; state: string; country: string; areas: string[] }

export class ApiError extends Error {
  status: number;
  fields?: Record<string, string>;
  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, headers: { 'content-type': 'application/json', ...init?.headers } });
  } catch {
    throw new ApiError('Can’t reach our servers — check your connection and try again.', 0);
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error ?? `Request failed (${res.status})`, res.status, body.fields);
  return body as T;
}

/** Sign-up, and log-in to an unconfirmed account, answer with this until the emailed code is entered. */
export interface VerifyStep { email: string; purpose: 'signup' | 'login' | 'reset'; minutes: number }
export type AuthResult = { user: Customer } | { verify: VerifyStep };

export type PublicOrder = Omit<OrderRecord, 'customer'> & { customer: { name: string; email: string; city: string; state: string; country: string } };

export const api = {
  me: () => request<{ user: Customer | null }>('/api/auth/me'),
  signup: (body: { name: string; email: string; password: string }) =>
    request<AuthResult>('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    request<AuthResult>('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  verify: (body: { email: string; purpose: 'signup' | 'login'; code: string }) =>
    request<{ user: Customer }>('/api/auth/verify', { method: 'POST', body: JSON.stringify(body) }),
  resendCode: (body: { email: string; purpose: VerifyStep['purpose'] }) =>
    request<{ verify: VerifyStep }>('/api/auth/resend', { method: 'POST', body: JSON.stringify(body) }),
  forgotPassword: (email: string) => request<{ verify: VerifyStep }>('/api/auth/password/forgot', { method: 'POST', body: JSON.stringify({ email }) }),
  resetPassword: (body: { email: string; code: string; password: string }) =>
    request<{ user: Customer }>('/api/auth/password/reset', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request<{ ok: true }>('/api/auth/logout', { method: 'POST' }),
  authConfig: () => request<{ googleClientId: string | null; supportEmail: string | null }>('/api/auth/config'),
  googleLogin: (credential: string) => request<{ user: Customer }>('/api/auth/google', { method: 'POST', body: JSON.stringify({ credential }) }),
  myOrders: () => request<{ orders: CustomerOrder[] }>('/api/auth/orders'),
  saveProfile: (body: { name: string; phone: string; address: Address }) =>
    request<{ user: Customer }>('/api/auth/profile', { method: 'PATCH', body: JSON.stringify(body) }),
  changePassword: (body: { current: string; next: string }) =>
    request<{ user: Customer }>('/api/auth/password', { method: 'POST', body: JSON.stringify(body) }),
  createOrder: (payload: CreateOrderPayload) =>
    request<{ order: PublicOrder; uploads: { index: number; expectedFiles: number; url: string }[] }>('/api/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrder: (id: string) => request<{ order: PublicOrder }>(`/api/orders/${encodeURIComponent(id)}`),
  reverseGeocode: (lat: number, lng: number) => request<{ address: AddressGuess }>(`/api/geo/reverse?lat=${lat}&lng=${lng}`),
  pincode: (pin: string) => request<PincodeInfo>(`/api/geo/pincode/${encodeURIComponent(pin)}`),

  /** Multipart upload with progress (fetch has no upload progress). */
  uploadPages(url: string, pages: Blob[], projectJson: string, onProgress?: (fraction: number) => void) {
    return new Promise<{ order: PublicOrder }>((resolve, reject) => {
      const form = new FormData();
      pages.forEach((blob, i) => form.append('pages', blob, `${String(i).padStart(3, '0')}.jpg`));
      form.append('project', projectJson);
      const xhr = new XMLHttpRequest();
      xhr.open('POST', url);
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); };
      xhr.onload = () => {
        let body: { error?: string } = {};
        try { body = JSON.parse(xhr.responseText); } catch { /* non-JSON error page */ }
        if (xhr.status >= 200 && xhr.status < 300) resolve(body as { order: PublicOrder });
        else reject(new ApiError(body.error ?? `Upload failed (${xhr.status})`, xhr.status));
      };
      xhr.onerror = () => reject(new ApiError('Upload interrupted — check your connection and retry.', 0));
      xhr.send(form);
    });
  },
};

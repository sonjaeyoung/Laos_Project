import type { Inquiry, PublicContent, Rate, Section, ServiceMember, ShoppingSite } from './types'

const API_BASE = import.meta.env.VITE_API_BASE || ''

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Request failed: ${response.status}`)
  }
  if (response.status === 204) {
    return undefined as T
  }
  return response.json() as Promise<T>
}

export type LiveBoard = {
  source: string
  sourceUrl: string
  rateDate: string
  fetchedAt: string
  quote: string
  basis: string
  live: boolean
  rates: { currency: string; buy: string; sell: string }[]
}

export function getPublicContent() {
  return request<PublicContent>('/api/public/content')
}

export function getExchangeRates() {
  return request<LiveBoard>('/api/public/exchange-rates')
}

export function submitInquiry(inquiry: Inquiry) {
  return request<Inquiry>('/api/public/inquiries', {
    method: 'POST',
    body: JSON.stringify(inquiry),
  })
}

export function submitMember(member: ServiceMember) {
  return request<ServiceMember>('/api/public/members', {
    method: 'POST',
    body: JSON.stringify(member),
  })
}

export function login(username: string, password: string) {
  return request<{ token: string; username: string }>('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

function auth(token: string) {
  return { Authorization: `Bearer ${token}` }
}

export function getAdminSections(token: string) {
  return request<Section[]>('/api/admin/sections', { headers: auth(token) })
}

export function updateSection(token: string, section: Section) {
  return request<Section>(`/api/admin/sections/${section.id}`, {
    method: 'PUT',
    headers: auth(token),
    body: JSON.stringify({
      sectionType: section.sectionType,
      displayOrder: section.displayOrder,
      published: section.published,
      translations: section.translations,
    }),
  })
}

export function getShoppingSites(token: string) {
  return request<ShoppingSite[]>('/api/admin/shopping-sites', { headers: auth(token) })
}

export function saveShoppingSite(token: string, site: ShoppingSite) {
  return request<ShoppingSite>('/api/admin/shopping-sites', {
    method: 'POST',
    headers: auth(token),
    body: JSON.stringify(site),
  })
}

export function deleteShoppingSite(token: string, id: number) {
  return request<void>(`/api/admin/shopping-sites/${id}`, { method: 'DELETE', headers: auth(token) })
}

export function getRate(token: string) {
  return request<Rate>('/api/admin/rate', { headers: auth(token) })
}

export function updateRate(token: string, rate: Rate) {
  return request<Rate>('/api/admin/rate', {
    method: 'PUT',
    headers: auth(token),
    body: JSON.stringify(rate),
  })
}

export function getInquiries(token: string) {
  return request<Inquiry[]>('/api/admin/inquiries', { headers: auth(token) })
}

export function getMembers(token: string) {
  return request<ServiceMember[]>('/api/admin/members', { headers: auth(token) })
}

export function updateInquiryStatus(token: string, id: number, status: string) {
  return request<Inquiry>(`/api/admin/inquiries/${id}/status`, {
    method: 'PATCH',
    headers: auth(token),
    body: JSON.stringify({ status }),
  })
}

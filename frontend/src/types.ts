export type Locale = 'lo' | 'en' | 'ko'

export interface Translation {
  locale: Locale
  title: string
  subtitle?: string
  body: string
  ctaLabel?: string
  ctaHref?: string
}

export interface Section {
  id: number
  slug: string
  sectionType: string
  displayOrder: number
  published: boolean
  translations: Translation[]
}

export interface ShoppingSite {
  id?: number
  name: string
  url: string
  displayOrder: number
}

export interface Rate {
  id?: number
  servicePercent: number
  generalRateUsd: number
  specialRateUsd: number
  maxOrderUsd: number
  volumetricFactor: number
  updatedNoteLo: string
  updatedNoteEn: string
}

export interface ServiceMember {
  id?: number
  memberNumber?: string | null
  customerName: string
  phone: string
  address: string
  productUrl: string
  createdAt?: string
}

export interface Inquiry {
  id?: number
  customerName: string
  phone: string
  productUrl: string
  note?: string
  memberNumber?: string
  status?: string
  createdAt?: string
}

export interface PublicContent {
  sections: Section[]
  shoppingSites: ShoppingSite[]
  rate: Rate | null
}

const BOARD_URL = 'https://www.bcel.com.la/bcel/exchange-rate.html?lang=en'
const TEN_MINUTES = 10 * 60 * 1000

type Board = {
  source: string
  sourceUrl: string
  rateDate: string
  fetchedAt: string
  quote: string
  basis: string
  live: boolean
  rates: { currency: string; buy: string; sell: string }[]
}

type RateRequest = { url?: string }
type RateResponse = {
  statusCode: number
  setHeader: (name: string, value: string) => void
  end: (body: string) => void
}

let cache: Board | null = null
let cachedAt = 0

export async function bcelBoard(): Promise<Board> {
  if (cache && Date.now() - cachedAt < TEN_MINUTES) return cache
  const response = await fetch(BOARD_URL, {
    headers: { 'User-Agent': 'KDExpress/1.0', Accept: 'text/html' },
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok) throw new Error(`BCEL returned ${response.status}`)
  const html = (await response.text()).replace(/\s+/g, ' ')
  const row =
    /<td[^>]*>\s*(USD 1-20|KRW|THB|EUR 1-20)\s*<\/td>\s*<td[^>]*>\s*([0-9,.-]+)\s*<\/td>\s*<td[^>]*>\s*([0-9,.-]+)\s*<\/td>\s*<td[^>]*>\s*([0-9,.-]+)\s*<\/td>\s*<td[^>]*>\s*([0-9,.-]+)\s*<\/td>/gi
  const rateDate = html.match(/Date:\s*(\d{4}-\d{2}-\d{2})/)?.[1] ?? ''
  const rates: Board['rates'] = []
  for (const match of html.matchAll(row)) {
    const currency = match[1].split(' ')[0]
    if (rates.some((rate) => rate.currency === currency)) continue
    const note = match[2]
    const eft = match[4]
    rates.push({ currency, buy: note === '-' ? eft : note, sell: match[5] })
  }
  if (rates.length < 4) throw new Error('BCEL board did not include USD, KRW, THB, and EUR')
  cache = {
    source: 'BCEL',
    sourceUrl: BOARD_URL,
    rateDate,
    fetchedAt: new Date().toISOString(),
    quote: 'LAK',
    basis: 'BCEL note buy and sell rate',
    live: true,
    rates,
  }
  cachedAt = Date.now()
  return cache
}

export function bcelRateMiddleware() {
  return async (req: RateRequest, res: RateResponse, next: () => void) => {
    const path = req.url?.split('?')[0]
    if (path !== '/api/public/exchange-rates') {
      next()
      return
    }
    try {
      const board = await bcelBoard()
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(board))
    } catch {
      res.statusCode = 503
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ live: false }))
    }
  }
}

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { getExchangeRates, submitInquiry, submitMember, type LiveBoard } from '../api'
import { labels, linkGuide, memberFields, orderGuide, rateBasisLine, rates, refund, restricted, schedule, shipping, shops } from '../siteCopy'
import type { Locale } from '../types'

const props = defineProps<{ locale: Locale }>()
const emit = defineEmits<{ 'update:locale': [Locale]; admin: [] }>()

const menuOpen = ref(false)
const sending = ref(false)
const sent = ref(false)
const error = ref('')
const inquiryOpen = ref(false)
const nameInput = ref<HTMLInputElement | null>(null)
const board = ref<LiveBoard | null>(null)
const closeLabel: Record<Locale, string> = { lo: 'ປິດ', en: 'Close', ko: '닫기' }

function quoteNumber(value: string | undefined) {
  if (!value) return null
  const parsed = Number(value.replace(/,/g, '').trim())
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function formatQuote(value: number, digits: number) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: true,
  }).format(value)
}

const shownRates = computed(() => {
  const quotes = board.value?.rates ?? []
  const usd = quotes.find((item) => item.currency === 'USD')
  const usdBuy = quoteNumber(usd?.buy)
  const usdSell = quoteNumber(usd?.sell)
  return rates.map((rate) => {
    const pending = { ...rate, buy: '…', sell: '…' }
    if (usdBuy == null || usdSell == null) return pending
    if (rate.currency === 'USD') {
      return { ...rate, buy: formatQuote(usdBuy, rate.digits), sell: formatQuote(usdSell, rate.digits) }
    }
    const live = quotes.find((item) => item.currency === rate.currency)
    const buyKip = quoteNumber(live?.buy)
    const sellKip = quoteNumber(live?.sell)
    if (buyKip == null || sellKip == null) return pending
    return {
      ...rate,
      buy: formatQuote(usdBuy / buyKip, rate.digits),
      sell: formatQuote(usdSell / sellKip, rate.digits),
    }
  })
})

const shopTrack = ref<HTMLElement | null>(null)
const shopIndex = ref(0)
const shopLead = ref(0)
const shopFollow = ref(1)
const shopDot = ref(0)
const shopShift = ref(0)
const shopInstant = ref(true)
const shotIndexes = ref(orderGuide.map(() => 0))
const linkShot = ref(0)
let shopTimer = 0
let shopWatch = 0
let shopLock = false
let shopMove = 0
let shopPointerDown = false
let shopPointerX = 0
let shopPointerY = 0
let shopSwiped = false
let shotTimer = 0
let rateTimer = 0

function finishShop(move: number) {
  if (move !== shopMove || !shopLock) return
  shopMove += 1
  window.clearTimeout(shopWatch)
  const landed = shopDot.value
  shopInstant.value = true
  shopIndex.value = landed
  shopLead.value = landed
  nextTick(() => {
    shopTrack.value?.getBoundingClientRect()
    shopShift.value = 0
    shopFollow.value = (landed + 1) % shops.length
    shopLock = false
  })
}

function goShop(index: number) {
  const count = shops.length
  const target = ((index % count) + count) % count
  if (shopLock || target === shopIndex.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shopIndex.value = target
    shopDot.value = target
    shopLead.value = target
    shopFollow.value = (target + 1) % count
    shopInstant.value = true
    shopShift.value = 0
    return
  }
  const move = ++shopMove
  shopLock = true
  shopDot.value = target
  window.clearTimeout(shopWatch)
  shopWatch = window.setTimeout(() => finishShop(move), 900)
  shopLead.value = shopIndex.value
  shopFollow.value = target
  shopInstant.value = true
  shopShift.value = 0
  nextTick(() => {
    requestAnimationFrame(() => {
      shopInstant.value = false
      requestAnimationFrame(() => {
        shopShift.value = -50
      })
    })
  })
}

function onShopTrackEnd(event: TransitionEvent) {
  if (event.target !== event.currentTarget || event.propertyName !== 'transform') return
  finishShop(shopMove)
}

function startShopSlides() {
  if (shopPointerDown) return
  window.clearInterval(shopTimer)
  shopTimer = window.setInterval(() => goShop(shopIndex.value + 1), 3200)
}

function stopShopSlides() {
  window.clearInterval(shopTimer)
}

function pressShop(event: PointerEvent) {
  shopPointerDown = true
  shopPointerX = event.clientX
  shopPointerY = event.clientY
  shopSwiped = false
  stopShopSlides()
  window.addEventListener('pointerup', releaseShop)
  window.addEventListener('pointercancel', releaseShop)
}

function releaseShop(event: PointerEvent) {
  if (!shopPointerDown) return
  shopPointerDown = false
  window.removeEventListener('pointerup', releaseShop)
  window.removeEventListener('pointercancel', releaseShop)
  const dx = event.clientX - shopPointerX
  const dy = event.clientY - shopPointerY
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
    shopSwiped = true
    goShop(shopIndex.value + (dx < 0 ? 1 : -1))
  }
  startShopSlides()
}

function onShopClick(event: MouseEvent) {
  if (!shopSwiped) return
  event.preventDefault()
  shopSwiped = false
}

function goShot(stepIndex: number, index: number) {
  const count = orderGuide[stepIndex].shots.length
  const next = shotIndexes.value.slice()
  next[stepIndex] = (index + count) % count
  shotIndexes.value = next
}

function goLinkShot(index: number) {
  const count = linkGuide.shots.length
  linkShot.value = (index + count) % count
}

function startShots() {
  window.clearInterval(shotTimer)
  shotTimer = window.setInterval(() => {
    orderGuide.forEach((_, stepIndex) => goShot(stepIndex, shotIndexes.value[stepIndex] + 1))
    goLinkShot(linkShot.value + 1)
  }, 3600)
}

function stopShots() {
  window.clearInterval(shotTimer)
}

function lockInquiryScroll(open: boolean) {
  document.documentElement.classList.toggle('inquiry-open', open)
  document.body.classList.toggle('inquiry-open', open)
}

function openInquiry() {
  sent.value = false
  error.value = ''
  menuOpen.value = false
  inquiryOpen.value = true
}

function closeInquiry() {
  inquiryOpen.value = false
}

function onInquiryKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && inquiryOpen.value) {
    event.preventDefault()
    closeInquiry()
  }
}

watch(inquiryOpen, (open) => {
  lockInquiryScroll(open)
  if (open) nextTick(() => nameInput.value?.focus())
})

onMounted(() => {
  loadRates()
  startShopSlides()
  startShots()
  window.addEventListener('keydown', onInquiryKeydown)
})
onUnmounted(() => {
  stopShopSlides()
  window.clearTimeout(shopWatch)
  window.removeEventListener('pointerup', releaseShop)
  window.removeEventListener('pointercancel', releaseShop)
  stopShots()
  window.clearTimeout(rateTimer)
  window.removeEventListener('keydown', onInquiryKeydown)
  lockInquiryScroll(false)
})

async function loadRates() {
  window.clearTimeout(rateTimer)
  try {
    const live = await getExchangeRates()
    if (!live.live || live.rates.length < 4) throw new Error('BCEL board is incomplete')
    board.value = live
    rateTimer = window.setTimeout(loadRates, 10 * 60 * 1000)
  } catch {
    rateTimer = window.setTimeout(loadRates, 20000)
  }
}
const form = reactive({ customerName: '', phone: '', productUrl: '', note: '', memberNumber: '' })
const memberForm = reactive({ customerName: '', phone: '', address: '' })
const memberSending = ref(false)
const memberSent = ref(false)
const memberError = ref('')

function setLocale(next: Locale) {
  emit('update:locale', next)
  menuOpen.value = false
}

async function saveMember() {
  memberSending.value = true
  memberSent.value = false
  memberError.value = ''
  try {
    await submitMember({
      customerName: memberForm.customerName,
      phone: memberForm.phone,
      address: memberForm.address,
    })
    memberForm.customerName = ''
    memberForm.phone = ''
    memberForm.address = ''
    memberSent.value = true
  } catch {
    memberError.value = labels[props.locale].fail
  } finally {
    memberSending.value = false
  }
}

async function send() {
  sending.value = true
  sent.value = false
  error.value = ''
  try {
    await submitInquiry(form)
    form.customerName = ''
    form.phone = ''
    form.productUrl = ''
    form.note = ''
    form.memberNumber = ''
    sent.value = true
  } catch {
    error.value = labels[props.locale].fail
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="campaign">
    <header class="campaign-nav">
      <a class="wordmark" href="#top">KD <span>EXPRESS</span></a>
      <nav :class="{ open: menuOpen }">
        <a v-for="item in labels[locale].nav" :key="item[0]" :href="item[0]" @click="menuOpen = false">{{ item[1] }}</a>
      </nav>
      <button type="button" class="nav-inquiry" @click="openInquiry">{{ labels[locale].cta }}</button>
      <div class="nav-tools">
        <div class="lang-flags">
          <button type="button" class="lang-flag" :class="{ on: locale === 'lo' }" aria-label="ລາວ" :aria-pressed="locale === 'lo'" @click="setLocale('lo')">
            <img src="/flags/laos.svg" alt="" />
          </button>
          <button type="button" class="lang-flag" :class="{ on: locale === 'en' }" aria-label="English" :aria-pressed="locale === 'en'" @click="setLocale('en')">
            <img src="/flags/usa.svg" alt="" />
          </button>
          <button type="button" class="lang-flag" :class="{ on: locale === 'ko' }" aria-label="한국어" :aria-pressed="locale === 'ko'" @click="setLocale('ko')">
            <img src="/flags/korea.svg" alt="" />
          </button>
        </div>
        <button class="admin-link" @click="emit('admin')">{{ labels[locale].admin }}</button>
        <button class="menu" @click="menuOpen = !menuOpen">Menu</button>
      </div>
    </header>

    <section id="top" class="hero chapter">
      <img class="hero-photo" src="/made/kd-hero-route.jpg" :alt="labels[locale].heroTitle" />
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <p class="kicker">{{ labels[locale].heroKicker }}</p>
        <h1>KOREA<br />LAOS</h1>
        <p class="lede">{{ labels[locale].heroTitle }}</p>
        <p class="body-copy">{{ labels[locale].heroBody }}</p>
        <button type="button" class="red-button" @click="openInquiry">{{ labels[locale].cta }}</button>
      </div>
    </section>

    <section class="chapter shops">
      <div class="chapter-head">
        <h2>{{ labels[locale].shopsTitle }}</h2>
        <p>{{ labels[locale].shopsBody }}</p>
      </div>
      <div class="shop-stage" @pointerdown="pressShop" @click.capture="onShopClick">
        <div class="shop-window">
          <div
            ref="shopTrack"
            class="shop-track"
            :class="{ instant: shopInstant }"
            :style="{ transform: `translateX(${shopShift}%)` }"
            @transitionend="onShopTrackEnd"
          >
            <a class="shop-card" :href="shops[shopLead].url" target="_blank" rel="noreferrer">
              <img :src="shops[shopLead].logo" alt="" draggable="false" />
              <strong>{{ shops[shopLead].name }}</strong>
            </a>
            <a class="shop-card" :href="shops[shopFollow].url" target="_blank" rel="noreferrer" tabindex="-1" aria-hidden="true">
              <img :src="shops[shopFollow].logo" alt="" draggable="false" />
              <strong>{{ shops[shopFollow].name }}</strong>
            </a>
          </div>
        </div>
        <div class="shop-controls">
          <button type="button" aria-label="Previous" @click="goShop(shopIndex - 1)">‹</button>
          <div class="shop-dots">
            <button v-for="(shop, index) in shops" :key="shop.name" type="button" :class="{ on: shopDot === index }" :aria-label="shop.name" @click="goShop(index)"></button>
          </div>
          <button type="button" aria-label="Next" @click="goShop(shopIndex + 1)">›</button>
        </div>
      </div>
    </section>

    <section id="order" class="chapter order">
      <div class="chapter-head">
        <h2>{{ labels[locale].orderTitle }}</h2>
      </div>
      <div class="order-flow">
        <article v-for="(step, stepIndex) in orderGuide" :key="step.title.en" class="order-block">
          <h3>{{ step.title[locale] }}</h3>
          <p>{{ step.body[locale] }}</p>
          <div class="shot-stage" @pointerdown="stopShots" @pointerup="startShots" @pointerleave="startShots">
            <figure>
              <img :key="step.shots[shotIndexes[stepIndex]].src" :src="step.shots[shotIndexes[stepIndex]].src" :alt="step.shots[shotIndexes[stepIndex]][locale]" />
              <figcaption>{{ step.shots[shotIndexes[stepIndex]][locale] }}</figcaption>
            </figure>
            <div class="shop-controls">
              <button type="button" aria-label="Previous" @click="goShot(stepIndex, shotIndexes[stepIndex] - 1)">‹</button>
              <div class="shop-dots">
                <button v-for="(shot, index) in step.shots" :key="shot.src" type="button" :class="{ on: shotIndexes[stepIndex] === index }" :aria-label="shot[locale]" @click="goShot(stepIndex, index)"></button>
              </div>
              <button type="button" aria-label="Next" @click="goShot(stepIndex, shotIndexes[stepIndex] + 1)">›</button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="fees" class="chapter fees">
      <div class="chapter-head">
        <h2>{{ labels[locale].feesTitle }}</h2>
        <p>{{ labels[locale].feesNote }}</p>
      </div>
      <figure class="section-photo"><img src="/made/kd-fees-parcel.jpg" :alt="labels[locale].feesTitle" /></figure>
      <div class="stat-row">
        <article v-for="card in labels[locale].feeCards" :key="card[0]">
          <strong>{{ card[0] }}</strong>
          <span>{{ card[1] }}</span>
        </article>
      </div>
    </section>

    <section id="restricted" class="chapter">
      <div class="chapter-head">
        <h2>{{ labels[locale].banTitle }}</h2>
        <p>{{ labels[locale].banNote }}</p>
      </div>
      <figure class="section-photo"><img src="/made/kd-restricted-air.jpg" :alt="labels[locale].banTitle" /></figure>
      <div class="ban-grid">
        <article v-for="(item, index) in restricted[locale]" :key="item.title">
          <span>0{{ index + 1 }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
        </article>
      </div>
    </section>

    <section id="shipping" class="chapter shipping">
      <div class="chapter-head">
        <h2>{{ labels[locale].shipTitle }}</h2>
      </div>
      <div class="split">
        <div>
          <ol>
            <li v-for="(step, index) in shipping[locale]" :key="step">
              <span>0{{ index + 1 }}</span>
              <p>{{ step }}</p>
            </li>
          </ol>
        </div>
        <figure>
          <img src="/made/kd-shipping-flow.jpg" :alt="labels[locale].shipTitle" />
        </figure>
      </div>
    </section>

    <section id="rates" class="chapter">
      <div class="chapter-head">
        <h2>{{ labels[locale].rateTitle }}</h2>
        <p>{{ rateBasisLine(locale, board?.rateDate) }}</p>
      </div>
      <div class="rate-row">
        <article v-for="rate in shownRates" :key="rate.currency">
          <strong>{{ rate.currency }}</strong>
          <small>{{ rate.name[locale] }}</small>
          <p><b>{{ labels[locale].buy }}</b> {{ rate.buy }} {{ rate.unit[locale] }}</p>
          <p><b>{{ labels[locale].sell }}</b> {{ rate.sell }} {{ rate.unit[locale] }}</p>
        </article>
      </div>
    </section>

    <section id="time" class="chapter">
      <div class="chapter-head">
        <h2>{{ labels[locale].timeTitle }}</h2>
      </div>
      <ul class="plain-list">
        <li v-for="note in labels[locale].timeNotes" :key="note">{{ note }}</li>
      </ul>
      <figure class="section-photo"><img src="/made/kd-delivery-window.jpg" :alt="labels[locale].timeTitle" /></figure>
      <div class="schedule">
        <article v-for="stop in schedule[locale]" :key="stop.when">
          <h3>{{ stop.when }}</h3>
          <p>{{ stop.what }}</p>
        </article>
      </div>
    </section>

    <section id="policy" class="chapter">
      <div class="chapter-head">
        <h2>{{ labels[locale].policyTitle }}</h2>
      </div>
      <ol class="policy-list">
        <li v-for="(rule, index) in refund[locale]" :key="rule">
          <span>0{{ index + 1 }}</span>
          {{ rule }}
        </li>
      </ol>
    </section>

    <section id="members" class="chapter member-service">
      <div class="chapter-head">
        <h2>{{ labels[locale].memberTitle }}</h2>
        <p>{{ labels[locale].memberBody }}</p>
      </div>
      <div class="member-service-layout">
        <div class="member-fields">
          <article v-for="field in memberFields[locale]" :key="field.label">
            <h3>{{ field.label }}</h3>
            <p>{{ field.body }}</p>
          </article>
        </div>
        <form class="member-form" @submit.prevent="saveMember">
          <label>
            <span>{{ labels[locale].name }}</span>
            <input v-model="memberForm.customerName" required maxlength="160" :placeholder="labels[locale].name" :aria-label="labels[locale].name" autocomplete="name" />
          </label>
          <label>
            <span>{{ labels[locale].phone }}</span>
            <input v-model="memberForm.phone" required maxlength="80" :placeholder="labels[locale].phone" :aria-label="labels[locale].phone" autocomplete="tel" />
          </label>
          <label>
            <span>{{ labels[locale].address }}</span>
            <input v-model="memberForm.address" required maxlength="500" :placeholder="labels[locale].address" :aria-label="labels[locale].address" autocomplete="street-address" />
          </label>
          <button class="red-button" type="submit" :disabled="memberSending">{{ labels[locale].memberSave }}</button>
          <p v-if="memberSent" class="ok" role="status">{{ labels[locale].memberSaved }}</p>
          <p v-if="memberError" class="bad" role="alert">{{ memberError }}</p>
        </form>
      </div>
      <article class="order-block member-link">
        <h3>{{ linkGuide.title[locale] }}</h3>
        <p>{{ linkGuide.body[locale] }}</p>
        <div class="shot-stage" @pointerdown="stopShots" @pointerup="startShots" @pointerleave="startShots">
          <figure>
            <img :key="linkGuide.shots[linkShot].src" :src="linkGuide.shots[linkShot].src" :alt="linkGuide.shots[linkShot][locale]" />
            <figcaption>{{ linkGuide.shots[linkShot][locale] }}</figcaption>
          </figure>
          <div class="shop-controls">
            <button type="button" aria-label="Previous" @click="goLinkShot(linkShot - 1)">‹</button>
            <div class="shop-dots">
              <button v-for="(shot, index) in linkGuide.shots" :key="shot.src" type="button" :class="{ on: linkShot === index }" :aria-label="shot[locale]" @click="goLinkShot(index)"></button>
            </div>
            <button type="button" aria-label="Next" @click="goLinkShot(linkShot + 1)">›</button>
          </div>
        </div>
      </article>
      <figure class="section-photo member-photo"><img src="/made/kd-member-card.jpg" :alt="labels[locale].memberTitle" /></figure>
    </section>

    <Teleport to="body">
      <div v-if="inquiryOpen" class="inquiry-backdrop" @click.self="closeInquiry">
        <div class="inquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="inquiry-dialog-title">
          <button type="button" class="inquiry-close" :aria-label="closeLabel[locale]" @click="closeInquiry">×</button>
          <h2 id="inquiry-dialog-title">{{ labels[locale].requestTitle }}</h2>
          <p>{{ labels[locale].requestBody }}</p>
          <form @submit.prevent="send">
            <input ref="nameInput" v-model="form.customerName" required :placeholder="labels[locale].name" :aria-label="labels[locale].name" autocomplete="name" />
            <input v-model="form.phone" required :placeholder="labels[locale].phone" :aria-label="labels[locale].phone" autocomplete="tel" />
            <label class="member-number">
              <span>{{ labels[locale].memberNumber }}</span>
              <input v-model="form.memberNumber" maxlength="80" placeholder="KDEX0018" :aria-label="labels[locale].memberNumber" autocomplete="off" />
            </label>
            <input v-model="form.productUrl" required type="url" placeholder="https://" aria-label="URL" />
            <textarea v-model="form.note" :placeholder="labels[locale].note" :aria-label="labels[locale].note"></textarea>
            <button class="red-button" type="submit" :disabled="sending">{{ labels[locale].send }}</button>
            <p v-if="sent" class="ok">{{ labels[locale].sent }}</p>
            <p v-if="error" class="bad">{{ error }}</p>
          </form>
        </div>
      </div>
    </Teleport>

    <footer>
      <strong>KD EXPRESS</strong>
      <span>Korea — Laos</span>
      <a class="portfolio-link" href="https://github.com/sonjaeyoung/portfolio" target="_blank" rel="noopener noreferrer">포트폴리오 / Portfolio</a>
    </footer>
  </div>
</template>

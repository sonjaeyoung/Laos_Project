<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { getExchangeRates, getMarketRates, submitInquiry, type LiveBoard } from '../api'
import { labels, memberFields, members, orderSteps, rates, refund, restricted, schedule, shipping, shops } from '../siteCopy'
import type { Locale } from '../types'

const props = defineProps<{ locale: Locale }>()
const emit = defineEmits<{ 'update:locale': [Locale]; admin: [] }>()

const menuOpen = ref(false)
const orderStep = ref(0)
const sending = ref(false)
const sent = ref(false)
const error = ref('')
const board = ref<LiveBoard | null>(null)
const rateState = ref<'loading' | 'bcel' | 'market' | 'sample'>('loading')

const shownRates = computed(() =>
  rates.map((rate) => {
    const live = board.value?.rates.find((item) => item.currency === rate.currency)
    return live ? { ...rate, buy: live.buy, sell: live.sell } : rate
  }),
)

const rateCaption = computed(() => {
  if (rateState.value === 'loading') return labels[props.locale].rateLoading
  if (rateState.value === 'market') return labels[props.locale].rateMarket
  if (rateState.value === 'sample') return labels[props.locale].rateSample
  return labels[props.locale].rateNote
})

onMounted(loadRates)

async function loadRates() {
  rateState.value = 'loading'
  try {
    board.value = await getExchangeRates()
    rateState.value = 'bcel'
    return
  } catch {
    // The published page can still show a live market cross when the Java API is down.
  }
  try {
    board.value = await getMarketRates()
    rateState.value = 'market'
  } catch {
    board.value = null
    rateState.value = 'sample'
  }
}
const form = reactive({ customerName: '', phone: '', productUrl: '', note: '' })

function setLocale(next: Locale) {
  emit('update:locale', next)
  menuOpen.value = false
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
      <div class="nav-tools">
        <button :class="{ on: locale === 'lo' }" @click="setLocale('lo')">ລາວ</button>
        <button :class="{ on: locale === 'en' }" @click="setLocale('en')">EN</button>
        <button :class="{ on: locale === 'ko' }" @click="setLocale('ko')">한국어</button>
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
        <a class="red-button" href="#request">{{ labels[locale].cta }}</a>
      </div>
    </section>

    <section class="chapter shops">
      <div class="chapter-head">
        <h2>{{ labels[locale].shopsTitle }}</h2>
        <p>{{ labels[locale].shopsBody }}</p>
      </div>
      <div class="shop-row">
        <a v-for="shop in shops" :key="shop.name" :href="shop.url" target="_blank" rel="noreferrer">
          <strong>{{ shop.name }}</strong>
          <small>{{ shop.url.replace('https://', '') }}</small>
        </a>
      </div>
    </section>

    <section id="order" class="chapter order">
      <div class="chapter-head">
        <h2>{{ labels[locale].orderTitle }}</h2>
        <p>{{ labels[locale].orderNote }}</p>
      </div>
      <div class="order-guide">
        <div class="order-steps">
          <button
            v-for="(step, index) in orderSteps[locale]"
            :key="step.title"
            type="button"
            :class="{ on: orderStep === index }"
            @click="orderStep = index"
          >
            <strong>{{ step.title }}</strong>
            <span>{{ step.body }}</span>
          </button>
        </div>
        <figure class="order-stage">
          <img :src="orderSteps[locale][orderStep].image" :alt="orderSteps[locale][orderStep].title" />
          <div class="order-nav">
            <button type="button" @click="orderStep = Math.max(0, orderStep - 1)">{{ labels[locale].orderPrev }}</button>
            <button type="button" @click="orderStep = Math.min(orderSteps[locale].length - 1, orderStep + 1)">{{ labels[locale].orderNext }}</button>
          </div>
        </figure>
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
      <div class="split">
        <div>
          <h2>{{ labels[locale].shipTitle }}</h2>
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
        <p>{{ rateCaption }}</p>
      </div>
      <div class="rate-row">
        <article v-for="rate in shownRates" :key="rate.currency">
          <strong>{{ rate.currency }}</strong>
          <small>{{ rate.name[locale] }}</small>
          <template v-if="rateState === 'market'">
            <p><b>LAK</b> {{ rate.buy }}</p>
          </template>
          <template v-else>
            <p><b>{{ labels[locale].buy }}</b> {{ rate.buy }}</p>
            <p><b>{{ labels[locale].sell }}</b> {{ rate.sell }}</p>
          </template>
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

    <section id="members" class="chapter">
      <div class="chapter-head">
        <h2>{{ labels[locale].memberTitle }}</h2>
        <p>{{ labels[locale].memberBody }}</p>
      </div>
      <figure class="section-photo member-photo"><img src="/made/kd-member-card.jpg" :alt="labels[locale].memberTitle" /></figure>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th v-for="header in labels[locale].headers" :key="header">{{ header }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in members" :key="row[0]">
              <td v-for="(cell, index) in row" :key="`${row[0]}-${index}`">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="field-row">
        <article v-for="field in memberFields[locale]" :key="field.label">
          <h3>{{ field.label }}</h3>
          <p>{{ field.body }}</p>
        </article>
      </div>
    </section>

    <section id="request" class="chapter request">
      <div class="chapter-head">
        <h2>{{ labels[locale].requestTitle }}</h2>
        <p>{{ labels[locale].requestBody }}</p>
      </div>
      <form @submit.prevent="send">
        <input v-model="form.customerName" required :placeholder="labels[locale].name" />
        <input v-model="form.phone" required :placeholder="labels[locale].phone" />
        <input v-model="form.productUrl" required type="url" placeholder="https://" />
        <textarea v-model="form.note" :placeholder="labels[locale].note"></textarea>
        <button class="red-button" :disabled="sending">{{ labels[locale].send }}</button>
        <p v-if="sent" class="ok">{{ labels[locale].sent }}</p>
        <p v-if="error" class="bad">{{ error }}</p>
      </form>
    </section>

    <footer>
      <strong>KD EXPRESS</strong>
      <span>Korea — Laos</span>
    </footer>
  </div>
</template>

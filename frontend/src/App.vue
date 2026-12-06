<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import HomeView from './components/HomeView.vue'
import {
  deleteShoppingSite,
  getAdminSections,
  getInquiries,
  getMembers,
  getRate,
  getShoppingSites,
  login,
  saveShoppingSite,
  updateInquiryStatus,
  updateRate,
  updateSection,
} from './api'
import type { Inquiry, Locale, Rate, Section, ServiceMember, ShoppingSite } from './types'

const locale = ref<Locale>('lo')
const page = ref<'site' | 'admin'>('site')
const token = ref(localStorage.getItem('kd_admin_token') || '')
const adminUsername = ref(localStorage.getItem('kd_admin_username') || '')
const loginForm = reactive({ username: 'admin', password: '' })
const adminError = ref('')
const adminMessage = ref('')
const adminLoading = ref(false)
const adminTab = ref<'content' | 'sites' | 'rates' | 'inquiries'>('content')
const sections = ref<Section[]>([])
const selectedSection = ref<Section | null>(null)
const adminSites = ref<ShoppingSite[]>([])
const siteDraft = reactive<ShoppingSite>({ name: '', url: '', displayOrder: 1 })
const rate = ref<Rate | null>(null)
const inquiries = ref<Inquiry[]>([])
const serviceMembers = ref<ServiceMember[]>([])

async function doLogin() {
  adminError.value = ''
  adminLoading.value = true
  try {
    const response = await login(loginForm.username, loginForm.password)
    token.value = response.token
    adminUsername.value = response.username
    localStorage.setItem('kd_admin_token', response.token)
    localStorage.setItem('kd_admin_username', response.username)
    await loadAdminData()
  } catch {
    adminError.value = '로그인에 실패했습니다. 계정 정보를 확인하세요.'
  } finally {
    adminLoading.value = false
  }
}

function logout() {
  token.value = ''
  adminUsername.value = ''
  localStorage.removeItem('kd_admin_token')
  localStorage.removeItem('kd_admin_username')
}

function cloneSection(section: Section) {
  selectedSection.value = JSON.parse(JSON.stringify(section)) as Section
}

async function loadAdminData() {
  if (!token.value) return
  adminError.value = ''
  adminLoading.value = true
  try {
    const [sectionData, siteData, rateData, inquiryData, memberData] = await Promise.all([
      getAdminSections(token.value),
      getShoppingSites(token.value),
      getRate(token.value),
      getInquiries(token.value),
      getMembers(token.value),
    ])
    sections.value = sectionData
    adminSites.value = siteData
    rate.value = rateData
    inquiries.value = inquiryData
    serviceMembers.value = memberData
    if (!selectedSection.value && sectionData.length) cloneSection(sectionData[0])
  } catch {
    adminError.value = '관리자 데이터를 불러오지 못했습니다. 다시 로그인해 주세요.'
  } finally {
    adminLoading.value = false
  }
}

async function saveSelectedSection() {
  if (!token.value || !selectedSection.value) return
  const saved = await updateSection(token.value, selectedSection.value)
  sections.value = sections.value.map((section) => (section.id === saved.id ? saved : section))
  selectedSection.value = JSON.parse(JSON.stringify(saved)) as Section
  adminMessage.value = '콘텐츠 섹션이 저장되었습니다.'
}

async function saveSite() {
  if (!token.value) return
  await saveShoppingSite(token.value, siteDraft)
  siteDraft.name = ''
  siteDraft.url = ''
  siteDraft.displayOrder = adminSites.value.length + 1
  adminSites.value = await getShoppingSites(token.value)
}

async function removeSite(site: ShoppingSite) {
  if (!token.value || !site.id) return
  await deleteShoppingSite(token.value, site.id)
  adminSites.value = await getShoppingSites(token.value)
}

function editSite(site: ShoppingSite) {
  Object.assign(siteDraft, site)
}

async function saveRate() {
  if (!token.value || !rate.value) return
  rate.value = await updateRate(token.value, rate.value)
  adminMessage.value = '요율 정보가 저장되었습니다.'
}

async function setInquiryStatus(item: Inquiry, status: string) {
  if (!token.value || !item.id) return
  const updated = await updateInquiryStatus(token.value, item.id, status)
  inquiries.value = inquiries.value.map((current) => (current.id === updated.id ? updated : current))
}

onMounted(() => {
  if (token.value) loadAdminData()
})
</script>

<template>
  <HomeView v-if="page === 'site'" v-model:locale="locale" @admin="page = 'admin'" />

  <main v-else class="admin-page">
    <section v-if="!token" class="admin-login">
      <button class="secondary-button" @click="page = 'site'">웹사이트로</button>
      <h1>관리자 로그인</h1>
      <form @submit.prevent="doLogin">
        <input v-model="loginForm.username" autocomplete="username" placeholder="Username" />
        <input v-model="loginForm.password" autocomplete="current-password" type="password" placeholder="Password" />
        <button class="primary-button" :disabled="adminLoading">로그인</button>
      </form>
      <p v-if="adminError" class="notice">{{ adminError }}</p>
    </section>

    <section v-else class="admin-dashboard">
      <div class="admin-header">
        <div>
          <h1>콘텐츠 관리자</h1>
          <p>{{ adminUsername }} 계정으로 로그인됨</p>
        </div>
        <div class="tab-row">
          <button class="secondary-button" @click="page = 'site'">웹사이트</button>
          <button class="secondary-button" @click="logout">로그아웃</button>
        </div>
      </div>
      <div class="tab-row">
        <button :class="{ active: adminTab === 'content' }" @click="adminTab = 'content'">콘텐츠</button>
        <button :class="{ active: adminTab === 'sites' }" @click="adminTab = 'sites'">쇼핑몰</button>
        <button :class="{ active: adminTab === 'rates' }" @click="adminTab = 'rates'">요율</button>
        <button :class="{ active: adminTab === 'inquiries' }" @click="adminTab = 'inquiries'">문의</button>
      </div>
      <p v-if="adminLoading" class="notice">관리자 데이터를 불러오는 중...</p>
      <p v-if="adminError" class="notice">{{ adminError }}</p>
      <p v-if="adminMessage" class="success">{{ adminMessage }}</p>

      <div v-if="adminTab === 'content'" class="admin-grid">
        <aside class="section-list">
          <button v-for="section in sections" :key="section.id" :class="{ active: selectedSection?.id === section.id }" @click="cloneSection(section)">
            {{ section.displayOrder }}. {{ section.slug }}
          </button>
        </aside>
        <form v-if="selectedSection" class="editor-card" @submit.prevent="saveSelectedSection">
          <label>Section type<input v-model="selectedSection.sectionType" /></label>
          <label>Display order<input v-model.number="selectedSection.displayOrder" type="number" /></label>
          <label class="checkbox"><input v-model="selectedSection.published" type="checkbox" /> 공개</label>
          <div v-for="translation in selectedSection.translations" :key="translation.locale" class="translation-editor">
            <h3>{{ translation.locale.toUpperCase() }}</h3>
            <label>Title<input v-model="translation.title" /></label>
            <label>Subtitle<input v-model="translation.subtitle" /></label>
            <label>Body<textarea v-model="translation.body" rows="6"></textarea></label>
          </div>
          <button class="primary-button">섹션 저장</button>
        </form>
      </div>

      <div v-if="adminTab === 'sites'" class="editor-card">
        <form class="inline-form" @submit.prevent="saveSite">
          <input v-model="siteDraft.name" required placeholder="Name" />
          <input v-model="siteDraft.url" required placeholder="URL" />
          <input v-model.number="siteDraft.displayOrder" required type="number" />
          <button class="primary-button">저장</button>
        </form>
        <div v-for="site in adminSites" :key="site.id" class="table-row">
          <span>{{ site.displayOrder }}</span>
          <strong>{{ site.name }}</strong>
          <small>{{ site.url }}</small>
          <button @click="editSite(site)">수정</button>
          <button @click="removeSite(site)">삭제</button>
        </div>
      </div>

      <form v-if="adminTab === 'rates' && rate" class="editor-card" @submit.prevent="saveRate">
        <label>Service %<input v-model.number="rate.servicePercent" type="number" step="0.01" /></label>
        <label>General USD/kg<input v-model.number="rate.generalRateUsd" type="number" step="0.01" /></label>
        <label>Special USD/kg<input v-model.number="rate.specialRateUsd" type="number" step="0.01" /></label>
        <label>Max order USD<input v-model.number="rate.maxOrderUsd" type="number" step="0.01" /></label>
        <label>Volumetric factor<input v-model.number="rate.volumetricFactor" type="number" step="0.00001" /></label>
        <label>Lao note<textarea v-model="rate.updatedNoteLo"></textarea></label>
        <label>English note<textarea v-model="rate.updatedNoteEn"></textarea></label>
        <button class="primary-button">요율 저장</button>
      </form>

      <div v-if="adminTab === 'inquiries'" class="editor-card">
        <div v-if="!inquiries.length">문의가 아직 없습니다.</div>
        <div v-for="item in inquiries" :key="item.id" class="inquiry-row">
          <div>
            <strong>{{ item.customerName }}</strong>
            <p v-if="item.memberNumber">회원번호 {{ item.memberNumber }}</p>
            <p>{{ item.phone }} · {{ item.productUrl }}</p>
            <small>{{ item.note }}</small>
          </div>
          <select :value="item.status" @change="setInquiryStatus(item, ($event.target as HTMLSelectElement).value)">
            <option>NEW</option>
            <option>CONTACTED</option>
            <option>DONE</option>
          </select>
        </div>
        <p class="admin-list-title"><strong>회원서비스</strong></p>
        <div v-if="!serviceMembers.length">등록된 회원이 없습니다.</div>
        <div v-for="item in serviceMembers" :key="item.id" class="inquiry-row">
          <div>
            <strong>{{ item.customerName }}</strong>
            <p v-if="item.memberNumber">회원번호 {{ item.memberNumber }}</p>
            <p>{{ item.phone }} · {{ item.productUrl }}</p>
            <small>{{ item.address }}</small>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

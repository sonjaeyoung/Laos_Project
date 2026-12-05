<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import {
  deleteShoppingSite,
  getAdminSections,
  getInquiries,
  getPublicContent,
  getRate,
  getShoppingSites,
  login,
  saveShoppingSite,
  submitInquiry,
  updateInquiryStatus,
  updateRate,
  updateSection,
} from './api'
import type { Inquiry, Locale, PublicContent, Rate, Section, ShoppingSite, Translation } from './types'

const fallbackContent: PublicContent = {
  sections: [
    {
      id: 1,
      slug: 'hero',
      sectionType: 'HERO',
      displayOrder: 1,
      published: true,
      translations: [
        { locale: 'lo', title: 'ບໍລິການສັ່ງຊື້ ແລະ ຂົນສົ່ງສິນຄ້າ ເກົາຫຼີ - ລາວ', subtitle: 'KD Express ບໍລິການສັ່ງຊື້ - ຂົນສົ່ງສິນຄ້າຢ່າງມືອາຊີບ', body: 'ຄູ່ມືການນຳໃຊ້ບໍລິການ KD Express ສຳລັບລູກຄ້າທີ່ຕ້ອງການຊື້ສິນຄ້າຈາກເວັບໄຊເກົາຫຼີ ແລະ ຈັດສົ່ງມາລາວ.', ctaLabel: 'ສົ່ງລິ້ງສິນຄ້າ', ctaHref: '#inquiry' },
        { locale: 'en', title: 'Korea-to-Laos Shopping and Delivery Service', subtitle: 'KD Express professional purchasing and delivery support', body: 'A practical guide for customers who want to buy products from Korean shopping websites and ship them safely to Laos through KD Express.', ctaLabel: 'Send a product link', ctaHref: '#inquiry' },
      ],
    },
    {
      id: 2,
      slug: 'shopping-sites',
      sectionType: 'CARDS',
      displayOrder: 2,
      published: true,
      translations: [
        { locale: 'lo', title: 'ເວັບໄຊສຳລັບສັ່ງຊື້ສິນຄ້າ', subtitle: 'ເລືອກເວັບໄຊທີ່ສົນໃຈ ແລ້ວສົ່ງລິ້ງໃຫ້ພະນັກງານ', body: 'ສາມາດເຂົ້າໄປໃນເວັບໄຊເກົາຫຼີ ບັນທຶກສິນຄ້າທີ່ຕ້ອງການ ແລ້ວສົ່ງ URL ໃຫ້ KD Express ເພື່ອດຳເນີນການ.' },
        { locale: 'en', title: 'Korean shopping sites we support', subtitle: 'Choose the item you want and send the link to our staff', body: 'Browse Korean shopping sites, save the product page you want, and send the URL to KD Express so our team can process the purchase.' },
      ],
    },
    {
      id: 3,
      slug: 'how-to-order',
      sectionType: 'STEPS',
      displayOrder: 3,
      published: true,
      translations: [
        { locale: 'lo', title: 'ວິທີການສັ່ງຊື້', subtitle: 'ຂັ້ນຕອນສັ່ງຊື້ 3 ພາກ', body: '1. ໃຊ້ Translate ເພື່ອຊ່ວຍແປໜ້າເວັບ. 2. ເລືອກ Category ແລະ ເລືອກສິນຄ້າ. 3. ເລືອກສີ, ຂະໜາດ, ຈຳນວນ ແລະ ກວດລາຄາ. 4. ບັນທຶກ URL ແລະ ສົ່ງໃຫ້ KD Express. 5. ຢືນຢັນຂໍ້ມູນ ແລະ ຊຳລະເງິນຕາມທີ່ພະນັກງານແນະນຳ.' },
        { locale: 'en', title: 'How to order', subtitle: 'Three simple parts from browsing to payment', body: '1. Use a translation tool to understand the Korean shopping page. 2. Open the category and choose the product. 3. Select color, size, quantity, and check the price. 4. Save the product URL and send it to KD Express. 5. Confirm product details and complete payment with staff guidance.' },
      ],
    },
    {
      id: 4,
      slug: 'fees',
      sectionType: 'RATES',
      displayOrder: 4,
      published: true,
      translations: [
        { locale: 'lo', title: 'ຂໍ້ມູນລາຄາ ແລະ ຄ່າບໍລິການ', subtitle: 'ຄ່າບໍລິການສັ່ງຊື້ ແລະ ຄ່າຂົນສົ່ງ = 10%', body: 'ຫາກຄ່າຂົນສົ່ງຕົວຈິງສູງກວ່າ 10% ຈະຄິດເພີ່ມ. ນ້ຳໜັກປະລິມາດ = ກວ້າງ x ຍາວ x ສູງ x 0.00022. ໃຊ້ນ້ຳໜັກທີ່ສູງກວ່າລະຫວ່າງນ້ຳໜັກຈິງ ແລະ ນ້ຳໜັກປະລິມາດ. ສິນຄ້າທົ່ວໄປ $12/kg, ສິນຄ້າພິເສດ $16/kg. ມູນຄ່າສິນຄ້າບໍ່ເກີນ $150 ຕໍ່ຄັ້ງ.' },
        { locale: 'en', title: 'Prices and service fees', subtitle: 'Purchasing and delivery service fee = 10%', body: 'If the real shipping cost is higher than 10%, an additional fee may apply. Volumetric weight = width x length x height x 0.00022. Shipping uses the higher value between actual and volumetric weight. General goods are $12/kg and special goods are $16/kg. Product value should not exceed $150 per order.' },
      ],
    },
    {
      id: 5,
      slug: 'restricted-items',
      sectionType: 'GRID',
      displayOrder: 5,
      published: true,
      translations: [
        { locale: 'lo', title: 'ສິນຄ້າອັນຕະລາຍ ຫ້າມຂົນສົ່ງທາງອາກາດ', subtitle: 'ກວດສອບລາຍການກ່ອນສົ່ງຄຳຂໍ', body: 'ລະເບີດ, ອາຍແກັສ, ຂອງແຫຼວໄວໄຟ, ຂອງແຂງໄວໄຟ, ວັດຖຸອອກຊິໄດສ໌, ວັດຖຸເປັນພິດ/ຕິດເຊື້ອ, ວັດຖຸກຳມັນຕະລັງສີ, ວັດຖຸກັດກ່ອນ, ຖ່ານລິທຽມ, Power Bank, ນ້ຳກ້ອນແຫ້ງ ແລະ ບຸຫຼີ່ໄຟຟ້າ ແມ່ນອ້າງອີງຕາມກົດໝາຍ ICAO.' },
        { locale: 'en', title: 'Dangerous goods prohibited for air transport', subtitle: 'Check restricted items before submitting a request', body: 'Explosives, gases, flammable liquids, flammable solids, oxidizers, toxic or infectious materials, radioactive materials, corrosives, lithium batteries, power banks, dry ice, and electronic cigarettes are restricted under ICAO and aviation rules.' },
      ],
    },
    {
      id: 6,
      slug: 'shipping-process',
      sectionType: 'TIMELINE',
      displayOrder: 6,
      published: true,
      translations: [
        { locale: 'lo', title: 'ຂະບວນການຂົນສົ່ງ', subtitle: 'ຈາກການຊື້ໃນເກົາຫຼີ ຫາ ການຮັບເຄື່ອງໃນລາວ', body: '1. ຕິດຕໍ່ເວັບໄຊເກົາຫຼີ. 2. ບັນທຶກສິນຄ້າແລະແຈ້ງຄຳຂໍ. 3. KD Express ກວດສອບການຊື້. 4. ໂອນເງິນຕາມອັດຕາ BCEL ພາຍໃນ 2 ຊົ່ວໂມງ. 5. ຮັບໃບຢືນຢັນ ແລະ ຕາຕະລາງຈັດສົ່ງ. 6. ຂົນສົ່ງຈາກເກົາຫຼີ. 7. ຮັບເຄື່ອງຢູ່ລາວ ແລະ ສົ່ງຕໍ່ພາຍໃນ.' },
        { locale: 'en', title: 'Shipping process', subtitle: 'From Korean checkout to receiving goods in Laos', body: '1. Contact the Korean shopping website. 2. Save product details and submit your request. 3. KD Express checks availability. 4. Transfer payment using the BCEL exchange rate within 2 hours. 5. Receive purchase confirmation and schedule. 6. Ship internationally from Korea. 7. Receive in Laos and connect to domestic delivery.' },
      ],
    },
    {
      id: 7,
      slug: 'exchange-rates',
      sectionType: 'FINANCE',
      displayOrder: 7,
      published: true,
      translations: [
        { locale: 'lo', title: 'ອັດຕາແລກປ່ຽນປະຈຳວັນ', subtitle: 'ອີງຕາມ BCEL ແລະ ອັບເດດທຸກມື້', body: 'ຕົວຢ່າງ: KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875. ກະລຸນາກວດສອບອັດຕາລ່າສຸດຜ່ານ BCEL ຫຼື ສອບຖາມ KD Express.' },
        { locale: 'en', title: 'Daily exchange rate notice', subtitle: 'Based on BCEL and updated every day', body: 'Example rates: KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875. Please check the latest BCEL rate or contact KD Express directly.' },
      ],
    },
    {
      id: 8,
      slug: 'delivery-time',
      sectionType: 'TIMELINE',
      displayOrder: 8,
      published: true,
      translations: [
        { locale: 'lo', title: 'ໄລຍະເວລາການຂົນສົ່ງ', subtitle: 'ເວລາຂຶ້ນກັບປະເພດສິນຄ້າ', body: 'ການຈັດສົ່ງພາຍໃນເກົາຫຼີໃຊ້ເວລາ 2-3 ວັນ. ສິນຄ້າສັ່ງທຳພິເສດ ຫຼື ນຳເຂົ້າອາດໃຊ້ 15-20 ວັນ. ສິນຄ້າຮອດສາງພຸດ/ພະຫັດເຊົ້າ ຈະຂົນສົ່ງຖ້ຽວບິນສຸກ/ຈັນ ແລະ ຮັບເຄື່ອງຈັນ/ອັງຄານ.' },
        { locale: 'en', title: 'Delivery time', subtitle: 'Timing depends on the product type', body: 'Domestic delivery inside Korea usually takes 2-3 days. Made-to-order or imported products may take 15-20 days. Goods arriving at the warehouse by Wednesday/Thursday morning are typically flown Friday/Monday and received in Laos Monday/Tuesday.' },
      ],
    },
    {
      id: 9,
      slug: 'refund-policy',
      sectionType: 'POLICY',
      displayOrder: 9,
      published: true,
      translations: [
        { locale: 'lo', title: 'ກົດລະບຽບການສົ່ງຄືນ ແລະ ຄືນເງິນ', subtitle: 'ແຈ້ງລ່ວງໜ້າຖ້າຕ້ອງການກວດສອບສິນຄ້າ', body: 'ສິນຄ້າຈະຖືກຂົນສົ່ງຕໍ່ຕາມສະພາບເດີມ. ຖ້າຕ້ອງການກວດສອບ ກະລຸນາແຈ້ງລ່ວງໜ້າ. ຫາກພົບບັນຫາຈາກການກວດສອບ ສາມາດສົ່ງຄືນ/ປ່ຽນ/ຍົກເລີກໄດ້. ຫຼັງເຄື່ອງຮອດລາວແລ້ວ ຖ້າບໍ່ແຈ້ງກ່ອນ ອາດບໍ່ສາມາດຄືນເງິນໄດ້. ຄ່າບໍລິການ 10% ບໍ່ຄືນຖ້າຍົກເລີກຫຼັງດຳເນີນການ.' },
        { locale: 'en', title: 'Return and refund policy', subtitle: 'Tell us in advance if you want item inspection', body: 'Products are forwarded in their original condition. If you need inspection, notify staff in advance. If an issue is found during inspection, return, exchange, or cancellation may be possible. After goods arrive in Laos without prior inspection request, compensation or refund may not be available. The 10% service fee is non-refundable after processing begins.' },
      ],
    },
    {
      id: 10,
      slug: 'membership',
      sectionType: 'TABLE',
      displayOrder: 10,
      published: true,
      translations: [
        { locale: 'lo', title: 'ລະບົບເລກສະມາຊິກ', subtitle: 'ໃຊ້ເພື່ອແຍກເຄື່ອງ ແລະ ບັນທຶກຄຳຮ້ອງຂໍ', body: 'ລູກຄ້າສາມາດລົງທະບຽນສະມາຊິກ ຫຼື ຮັບເລກສະມາຊິກເຊັ່ນ KDEX0018. ເລກສະມາຊິກ, ຊື່, ເບີໂທ ແລະ ທີ່ຢູ່ ຊ່ວຍໃຫ້ KD Express ແຍກເຄື່ອງ ແຈ້ງການຈັດສົ່ງ ແລະ ສົ່ງຕໍ່ພາຍໃນປະເທດ.' },
        { locale: 'en', title: 'Membership number system', subtitle: 'Used for sorting parcels and recording special requests', body: 'Customers can register individually or receive a member number such as KDEX0018. Member number, name, phone, and address help KD Express sort arrivals, notify delivery status, and arrange domestic delivery in Laos.' },
      ],
    },
    {
      id: 11,
      slug: 'inquiry',
      sectionType: 'FORM',
      displayOrder: 11,
      published: true,
      translations: [
        { locale: 'lo', title: 'ສົ່ງລິ້ງສິນຄ້າໃຫ້ KD Express', subtitle: 'ພະນັກງານຈະກວດສອບ ແລະ ຕິດຕໍ່ກັບທ່ານ', body: 'ກະລຸນາໃສ່ຊື່, ເບີໂທ, URL ສິນຄ້າ ແລະ ຂໍ້ມູນເພີ່ມເຕີມ.', ctaLabel: 'ສົ່ງຄຳຂໍ' },
        { locale: 'en', title: 'Send your product link to KD Express', subtitle: 'Our staff will check it and contact you', body: 'Enter your name, phone number, product URL, and any notes such as color, size, or quantity.', ctaLabel: 'Submit request' },
      ],
    },
  ],
  shoppingSites: [
    { id: 1, name: 'Gmarket', url: 'https://www.gmarket.co.kr', displayOrder: 1 },
    { id: 2, name: 'Coupang', url: 'https://www.coupang.com', displayOrder: 2 },
    { id: 3, name: 'Auction', url: 'https://www.auction.co.kr', displayOrder: 3 },
    { id: 4, name: 'Naver Shopping', url: 'https://shopping.naver.com', displayOrder: 4 },
    { id: 5, name: 'Musinsa', url: 'https://www.musinsa.com', displayOrder: 5 },
    { id: 6, name: '11st', url: 'https://www.11st.co.kr', displayOrder: 6 },
    { id: 7, name: 'SSG.COM', url: 'https://www.ssg.com', displayOrder: 7 },
  ],
  rate: {
    id: 1,
    servicePercent: 10,
    generalRateUsd: 12,
    specialRateUsd: 16,
    maxOrderUsd: 150,
    volumetricFactor: 0.00022,
    updatedNoteLo: 'ກະລຸນາກວດສອບອັດຕາລ່າສຸດກັບ KD Express.',
    updatedNoteEn: 'Please confirm the latest rate with KD Express.',
  },
}

const locale = ref<Locale>('lo')
const page = ref<'site' | 'admin'>('site')
const publicContent = ref<PublicContent | null>(null)
const publicLoading = ref(true)
const publicError = ref('')
const inquirySent = ref(false)
const inquirySending = ref(false)
const inquiry = reactive<Inquiry>({ customerName: '', phone: '', productUrl: '', note: '' })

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

const koreanTranslations: Record<string, Omit<Translation, 'locale'>> = {
  hero: {
    title: '한국-라오스 구매대행 및 배송 서비스',
    subtitle: 'KD Express의 전문 구매대행·국제배송 안내',
    body: '한국 온라인 쇼핑몰에서 상품을 구매하고 라오스로 안전하게 배송받기 위한 KD Express 이용 가이드입니다.',
    ctaLabel: '상품 링크 보내기',
    ctaHref: '#inquiry',
  },
  'shopping-sites': {
    title: '주문 가능한 한국 쇼핑몰',
    subtitle: '원하는 상품 페이지 링크를 저장해 직원에게 전달합니다',
    body: 'G마켓, 쿠팡, 옥션, 네이버 쇼핑, 무신사, 11번가, SSG 등 한국 쇼핑몰에서 원하는 상품을 찾은 뒤 URL을 KD Express에 보내면 구매 가능 여부와 비용을 확인합니다.',
  },
  'how-to-order': {
    title: '주문 방법',
    subtitle: '상품 검색부터 결제 확인까지의 단계',
    body: '1. 번역 기능으로 한국 쇼핑몰 페이지를 확인합니다. 2. 카테고리에서 원하는 상품을 선택합니다. 3. 색상, 사이즈, 수량과 가격을 확인합니다. 4. 상품 URL을 복사해 KD Express에 보냅니다. 5. 직원 안내에 따라 최종 금액을 확인하고 결제합니다.',
  },
  fees: {
    title: '비용 및 서비스 요율',
    subtitle: '구매대행 및 배송 기준 수수료 10%',
    body: '실제 배송비가 10% 기준보다 높을 경우 추가 비용이 발생할 수 있습니다. 부피중량은 가로 x 세로 x 높이 x 0.00022로 계산하며 실제중량과 부피중량 중 큰 값을 적용합니다. 일반 상품은 kg당 $12, 특수 상품은 kg당 $16 기준이며 1회 상품 금액은 $150를 초과하지 않는 것을 기준으로 합니다.',
  },
  'restricted-items': {
    title: '항공 운송 금지 및 주의 품목',
    subtitle: '주문 요청 전에 반드시 확인해야 하는 위험물 안내',
    body: '폭발물, 가스류, 인화성 액체/고체, 산화성 물질, 독성·감염성 물질, 방사성 물질, 부식성 물질, 리튬 배터리, 보조배터리, 드라이아이스, 전자담배 등은 국제항공운송 규정상 제한될 수 있습니다.',
  },
  'shipping-process': {
    title: '배송 진행 절차',
    subtitle: '한국 쇼핑몰 구매부터 라오스 수령과 국내 배송 연결까지',
    body: '1. 한국 쇼핑몰에서 원하는 상품을 확인합니다. 2. 주문할 상품을 저장하고 주문 요청을 알립니다. 3. 구매 가능 여부를 확인한 뒤 주문합니다. 4. 주문 확인 후 BCEL 환율로 2시간 안에 입금합니다. 5. 구매확인서, 배송 일정, 관련 서류를 전달합니다. 6. 한국에서 국제우편으로 발송합니다. 7. 라오스에서 수령하고 국내 배송사와 연결합니다. 국내 배송비는 도착지에서 결제합니다.',
  },
  'exchange-rates': {
    title: '결제 환율 및 금융 안내',
    subtitle: 'BCEL 기준 환율을 참고하고 매일 최신 환율을 확인합니다',
    body: 'PPT 예시 환율은 KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875입니다. 실제 결제 전에는 BCEL 앱/웹사이트 또는 KD Express 직원에게 최신 환율을 확인해야 합니다.',
  },
  'delivery-time': {
    title: '배송 소요 기간',
    subtitle: '상품 종류와 입고 일정에 따라 달라집니다',
    body: '한국 국내 배송은 보통 2-3일이 소요됩니다. 주문 제작 또는 해외 수입 상품은 15-20일이 걸릴 수 있습니다. 수요일/목요일 오전까지 창고에 도착한 상품은 금요일/월요일 항공편으로 라오스에 이동하고 월요일/화요일 수령 및 국내 배송 연결이 진행됩니다.',
  },
  'refund-policy': {
    title: '반품 및 환불 정책',
    subtitle: '상품 검수가 필요하면 사전에 요청해야 합니다',
    body: '한국에서 도착한 상품은 기본적으로 원래 상태 그대로 배송됩니다. 검수가 필요한 경우 사전에 요청해야 하며, 검수 중 문제가 확인되면 반품/교환/취소가 가능할 수 있습니다. 라오스 도착 후 사전 검수 요청이 없었던 상품은 보상이나 환불이 어려울 수 있고, 처리 시작 후 10% 서비스 수수료는 환불되지 않습니다.',
  },
  membership: {
    title: '회원번호 시스템',
    subtitle: '개인 회원을 등록하거나 회원번호를 발급받습니다. 예시: KDEX0018',
    body: '회원번호는 주문 시 특별 요청과 추가 내용을 기록하고 배송을 진행할 때 사용합니다. 이름은 상품 도착 시 물건을 구분하는 데 필요하고, 전화번호는 배송·도착 안내에 사용합니다. 주소는 라오스 국내 배송이 필요할 때 필요합니다.',
  },
  inquiry: {
    title: '상품 링크를 KD Express에 보내기',
    subtitle: '직원이 확인 후 연락드립니다',
    body: '이름, 전화번호, 상품 URL, 색상/사이즈/수량 등 요청사항을 입력해 주세요.',
    ctaLabel: '문의 보내기',
  },
}

function withKoreanTranslations(source: PublicContent): PublicContent {
  return {
    ...source,
    sections: source.sections.map((section) => {
      const draft = koreanTranslations[section.slug]
      if (!draft || section.translations.some((translation) => translation.locale === 'ko')) {
        return section
      }
      return {
        ...section,
        translations: [...section.translations, { locale: 'ko', ...draft }],
      }
    }),
  }
}

const content = computed(() => withKoreanTranslations(publicContent.value || fallbackContent))
const hero = computed(() => content.value.sections.find((section) => section.slug === 'hero'))
const inquirySection = computed(() => content.value.sections.find((section) => section.slug === 'inquiry'))
const mainSections = computed(() => content.value.sections.filter((section) => !['hero', 'inquiry'].includes(section.slug)))

const guideImages: Record<string, Record<Locale, { src: string; caption: string }[]>> = {
  'how-to-order': {
    lo: [
      { src: '/ppt/image18.jpg', caption: 'ເປີດໜ້າສິນຄ້າ ແລ້ວກົດໄອຄອນຮ່ວມແບ່ງ (Share).' },
      { src: '/ppt/image19.jpg', caption: 'ໃນໜ້າຕ່າງ ຮ່ວມແບ່ງ/공유하기 ໃຫ້ຄັດລອກ URL ຂອງສິນຄ້າ.' },
      { src: '/ppt/image20.jpg', caption: 'ສົ່ງ URL ທີ່ຄັດລອກໄປຫາພະນັກງານ KD Express.' },
    ],
    en: [
      { src: '/ppt/image18.jpg', caption: 'Open the product page and tap the share icon.' },
      { src: '/ppt/image19.jpg', caption: 'In the Share window, copy the product URL.' },
      { src: '/ppt/image20.jpg', caption: 'Send the copied URL to KD Express.' },
    ],
    ko: [
      { src: '/ppt/image18.jpg', caption: '상품 페이지에서 공유 아이콘을 누릅니다.' },
      { src: '/ppt/image19.jpg', caption: '공유하기 창에서 상품 URL을 복사합니다.' },
      { src: '/ppt/image20.jpg', caption: '복사한 링크를 KD Express 대화창으로 보냅니다.' },
    ],
  },
  'shipping-process': {
    lo: [
      { src: '/ppt/image39.png', caption: 'ສາງເກົາຫຼີ, ການຂົນສົ່ງສາກົນ ແລະ ການຮັບເຄື່ອງທີ່ລາວ.' },
    ],
    en: [
      { src: '/ppt/image39.png', caption: 'Korea warehouse handling, international transport, and receiving in Laos.' },
    ],
    ko: [
      { src: '/ppt/image39.png', caption: '한국 창고 보관, 국제 운송, 라오스 도착 후 분류 장면입니다.' },
    ],
  },
}

const membershipRows = [
  ['KDEX0018', 'MINJAE / LEE', '020-5903-7921', '8', 'XXXXX, XXXXX'],
  ['KDEX0019', 'KING / DOM', '020-XXXX-XXX', 'X', 'XXXXX, XXXXX'],
  ['KDEX0035', 'XXXXX / XXXXXX', '020-XXXX-XXX', 'X', 'XXXXX, XXXXX'],
]

const membershipFields: Record<Locale, { label: string; body: string }[]> = {
  lo: [
    { label: 'ເລກສະມາຊິກ', body: 'ໃຊ້ບັນທຶກຄຳຮ້ອງຂໍພິເສດ ຫຼື ລາຍລະອຽດເພີ່ມເຕີມຕອນສັ່ງຊື້ ແລ້ວດຳເນີນການຈັດສົ່ງ.' },
    { label: 'ຊື່ສະມາຊິກ', body: 'ຈຳເປັນສຳລັບການແຍກເຄື່ອງເມື່ອສິນຄ້າຮອດ.' },
    { label: 'ເບີໂທລະສັບ', body: 'ໃຊ້ແຈ້ງຂໍ້ມູນການຈັດສົ່ງ ແລະ ການຮອດຂອງເຄື່ອງ.' },
    { label: 'ທີ່ຢູ່ສະມາຊິກ', body: 'ຈຳເປັນຖ້າຕ້ອງການໃຫ້ຈັດສົ່ງພາຍໃນປະເທດ.' },
  ],
  en: [
    { label: 'Member number', body: 'Used to record a special request or extra order details, then continue the delivery.' },
    { label: 'Member name', body: 'Needed to separate parcels when the goods arrive.' },
    { label: 'Phone number', body: 'Used to notify delivery status and arrival.' },
    { label: 'Member address', body: 'Needed when domestic delivery inside Laos is requested.' },
  ],
  ko: [
    { label: '회원번호', body: '주문할 때 특별 요청이나 추가 내용을 기록하고, 그 번호로 배송을 진행합니다.' },
    { label: '회원 이름', body: '상품이 도착했을 때 누구의 물건인지 구분하는 데 필요합니다.' },
    { label: '전화번호', body: '배송 안내와 물건 도착 알림에 사용합니다.' },
    { label: '회원 주소', body: '라오스 국내 배송이 필요할 때 필요합니다.' },
  ],
}

const membershipHeaders: Record<Locale, string[]> = {
  lo: ['ເລກສະມາຊິກ', 'ຊື່', 'ເບີໂທລະສັບ', 'ຈຳນວນຄັ້ງ', 'ທີ່ຢູ່'],
  en: ['Member no.', 'Name', 'Phone', 'Orders', 'Address'],
  ko: ['회원번호', '이름', '전화번호', '이용 횟수', '주소'],
}

const structuredSteps: Record<string, Partial<Record<Locale, string[]>>> = {
  'how-to-order': {
    lo: [
      'ໃຊ້ Translate ເພື່ອຊ່ວຍແປໜ້າເວັບເກົາຫຼີເປັນພາສາລາວ.',
      'ເລືອກ Category ແລະ ເລືອກສິນຄ້າທີ່ຕ້ອງການ.',
      'ເລືອກສີ, ຂະໜາດ, ຈຳນວນ ແລະ ກວດລາຄາກ່ອນສົ່ງຄຳຂໍ.',
      'ບັນທຶກ URL ແລະ ສົ່ງໃຫ້ພະນັກງານ KD Express.',
      'ຢືນຢັນຂໍ້ມູນ ແລະ ຊຳລະເງິນຕາມທີ່ພະນັກງານແນະນຳ.',
    ],
    en: [
      'Use a translation tool to understand the Korean shopping page.',
      'Open the category and choose the product you want.',
      'Select color, size, quantity, and check the price before requesting purchase.',
      'Copy the product URL and send it to KD Express staff.',
      'Confirm the details and complete payment with staff guidance.',
    ],
    ko: [
      '번역 기능으로 한국 쇼핑몰 페이지를 확인합니다.',
      '카테고리에서 원하는 상품을 선택합니다.',
      '색상, 사이즈, 수량과 가격을 확인합니다.',
      '상품 URL을 복사해 KD Express 직원에게 전달합니다.',
      '최종 상품 정보와 금액을 확인하고 결제합니다.',
    ],
  },
  'shipping-process': {
    lo: [
      'ຕິດຕໍ່ເວັບໄຊເກົາຫຼີເພື່ອຊື້ສິນຄ້າທີ່ຕ້ອງການ.',
      'ບັນທຶກສິນຄ້າທີ່ຕ້ອງການສັ່ງຊື້ ແລະ ແຈ້ງຄຳຂໍສັ່ງຊື້.',
      'ກວດສອບວ່າສິນຄ້າສາມາດຊື້ໄດ້ ຫຼືບໍ່ ແລ້ວດຳເນີນການສັ່ງຊື້.',
      'ຫຼັງຢືນຢັນການສັ່ງຊື້ ໂອນເງິນຕາມອັດຕາແລກປ່ຽນ BCEL ພາຍໃນ 2 ຊົ່ວໂມງ.',
      'ສົ່ງໃບຢືນຢັນການຊື້ ພ້ອມກຳນົດການຈັດສົ່ງ ແລະ ເອກະສານອື່ນໆ.',
      'ດຳເນີນການຂົນສົ່ງທາງໄປສະນີສາກົນຈາກເກົາຫຼີ.',
      'ຮັບເຄື່ອງທີ່ລາວ ແລະ ເຊື່ອມຕໍ່ບໍລິສັດຂົນສົ່ງພາຍໃນລາວ. ຄ່າຂົນສົ່ງພາຍໃນ ຈ່າຍປາຍທາງ.',
    ],
    en: [
      'Open the Korean shopping site and find the product.',
      'Save the item and submit the purchase request.',
      'Check whether the item can be purchased, then place the order.',
      'After confirmation, transfer payment at the BCEL exchange rate within 2 hours.',
      'Receive the purchase confirmation, delivery schedule, and related documents.',
      'Ship the parcel from Korea by international post.',
      'Receive it in Laos and connect a domestic carrier. Domestic delivery is paid on arrival.',
    ],
    ko: [
      '한국 쇼핑몰에서 원하는 상품을 확인합니다.',
      '주문할 상품을 저장하고 주문 요청을 전달합니다.',
      '구매 가능 여부를 확인한 뒤 주문을 진행합니다.',
      '주문 확인 후 BCEL 환율 기준으로 2시간 안에 입금합니다.',
      '구매확인서, 배송 일정, 관련 서류를 전달받습니다.',
      '한국에서 국제우편으로 발송합니다.',
      '라오스에서 수령하고 국내 배송사와 연결합니다. 국내 배송비는 도착지에서 결제합니다.',
    ],
  },
  'delivery-time': {
    lo: [
      'ການຈັດສົ່ງພາຍໃນເກົາຫຼີໂດຍປົກກະຕິໃຊ້ເວລາ 2-3 ວັນ.',
      'ສິນຄ້າສັ່ງທຳພິເສດ ຫຼື ນຳເຂົ້າອາດໃຊ້ 15-20 ວັນ.',
      'ສິນຄ້າຮອດສາງພຸດ/ພະຫັດເຊົ້າ ຈະຂົນສົ່ງຖ້ຽວບິນສຸກ/ຈັນ.',
      'ຮັບເຄື່ອງໃນລາວປະມານຈັນ/ອັງຄານ ແລະ ສົ່ງຕໍ່ພາຍໃນ.',
    ],
    en: [
      'Domestic delivery inside Korea usually takes 2-3 days.',
      'Made-to-order or imported products may take 15-20 days.',
      'Goods arriving by Wednesday/Thursday morning usually fly Friday/Monday.',
      'Goods are received in Laos around Monday/Tuesday and connected to domestic delivery.',
    ],
    ko: [
      '한국 국내 배송은 보통 2-3일이 소요됩니다.',
      '주문 제작 또는 해외 수입 상품은 15-20일이 걸릴 수 있습니다.',
      '수요일/목요일 오전까지 창고에 도착한 상품은 금요일/월요일 항공편으로 이동합니다.',
      '라오스에서는 월요일/화요일쯤 수령 후 국내 배송으로 연결됩니다.',
    ],
  },
}


const restrictedDetails: Record<Locale, { title: string; body: string }[]> = {
  lo: [
    { title: 'ລະເບີດ / ວັດຖຸໄຟ', body: 'ກະສຸນ, ພະລຸ, ລູກລະເບີດຄວັນ' },
    { title: 'ອາຍແກັສ', body: 'ໄຟແຊັກແກັສ, ສະເປຣ, ແກັສບູທານ, LPG' },
    { title: 'ຂອງແຫຼວ / ຂອງແຂງໄວໄຟ', body: 'ສີທາ, ເຫຼົ້າ, ນ້ຳມັນ, ໄມ້ຂີດໄຟ, ຖ່ານຈູດ' },
    { title: 'ວັດຖຸອັນຕະລາຍອື່ນໆ', body: 'ຢາພິດ, ວັດຖຸກັດກ່ອນ, ຖ່ານລິທຽມ, Power Bank, ນ້ຳກ້ອນແຫ້ງ' },
  ],
  en: [
    { title: 'Explosives and ignition materials', body: 'Ammunition, fireworks, smoke bombs, and similar dangerous goods.' },
    { title: 'Gas products', body: 'Gas lighters, sprays, butane gas, fire extinguishers, and LPG.' },
    { title: 'Flammable liquids and solids', body: 'Paint, alcohol, thinner, gasoline, matches, charcoal, and grill fuel.' },
    { title: 'Other restricted goods', body: 'Toxic, corrosive, radioactive, lithium battery, power bank, dry ice, and e-cigarette items.' },
  ],
  ko: [
    { title: '폭발물 및 발화성 물질', body: '탄약, 폭죽, 연막탄 등 항공 운송 위험물에 해당하는 품목입니다.' },
    { title: '가스류 제품', body: '가스 라이터, 스프레이, 부탄가스, 소화기, LPG 등은 제한될 수 있습니다.' },
    { title: '인화성 액체/고체', body: '페인트, 주류, 시너, 휘발유, 성냥, 착화탄, 숯 등은 주의가 필요합니다.' },
    { title: '기타 위험물', body: '독성·부식성·방사성 물질, 리튬 배터리, 보조배터리, 드라이아이스, 전자담배 등은 운송 전 확인해야 합니다.' },
  ],
}

const exchangeRateCards: Record<Locale, { currency: string; buy: string; sell: string; note: string }[]> = {
  lo: [
    { currency: 'KRW', buy: '14.16', sell: '14.44', note: 'ວອນເກົາຫຼີ' },
    { currency: 'USD', buy: '21,182', sell: '21,507', note: 'ໂດລາສະຫະລັດ' },
    { currency: 'THB', buy: '682.96', sell: '690.77', note: 'ບາດໄທ' },
    { currency: 'EUR', buy: '25,368', sell: '25,875', note: 'ເອີໂຣ' },
  ],
  en: [
    { currency: 'KRW', buy: '14.16', sell: '14.44', note: 'Korean won' },
    { currency: 'USD', buy: '21,182', sell: '21,507', note: 'US dollar' },
    { currency: 'THB', buy: '682.96', sell: '690.77', note: 'Thai baht' },
    { currency: 'EUR', buy: '25,368', sell: '25,875', note: 'Euro' },
  ],
  ko: [
    { currency: 'KRW', buy: '14.16', sell: '14.44', note: '한국 원화' },
    { currency: 'USD', buy: '21,182', sell: '21,507', note: '미국 달러' },
    { currency: 'THB', buy: '682.96', sell: '690.77', note: '태국 바트' },
    { currency: 'EUR', buy: '25,368', sell: '25,875', note: '유로' },
  ],
}

function imagesFor(section: Section) {
  return guideImages[section.slug]?.[locale.value] || []
}

function stepsFor(section: Section) {
  return structuredSteps[section.slug]?.[locale.value] || structuredSteps[section.slug]?.en || splitBody(tr(section).body)
}

function tr(section?: Section | null): Translation {
  const empty: Translation = { locale: locale.value, title: '', subtitle: '', body: '' }
  return section?.translations.find((item) => item.locale === locale.value)
    || section?.translations.find((item) => item.locale === 'en')
    || section?.translations[0]
    || empty
}

function splitBody(body: string) {
  return body
    .split(/(?=\d+\.)|\.\s+/)
    .map((part) => part.trim().replace(/\.$/, ''))
    .filter(Boolean)
}

async function loadPublicContent() {
  publicLoading.value = true
  publicError.value = ''
  try {
    publicContent.value = await getPublicContent()
  } catch (error) {
    publicError.value = locale.value === 'lo'
      ? 'API ບໍ່ພ້ອມໃຊ້ງານ. ກຳລັງສະແດງຂໍ້ມູນຕົວຢ່າງ.'
      : locale.value === 'ko'
        ? 'API에 연결되지 않아 내장된 초안 콘텐츠를 표시합니다.'
        : 'The API is not available. Showing built-in sample content.'
    publicContent.value = fallbackContent
  } finally {
    publicLoading.value = false
  }
}

async function sendInquiry() {
  inquirySending.value = true
  inquirySent.value = false
  publicError.value = ''
  try {
    await submitInquiry(inquiry)
    inquiry.customerName = ''
    inquiry.phone = ''
    inquiry.productUrl = ''
    inquiry.note = ''
    inquirySent.value = true
  } catch (error) {
    publicError.value = locale.value === 'lo'
      ? 'ບໍ່ສາມາດສົ່ງຄຳຂໍໄດ້. ກະລຸນາລອງໃໝ່.'
      : 'Could not submit the request. Please try again.'
  } finally {
    inquirySending.value = false
  }
}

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
  } catch (error) {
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
  selectedSection.value = JSON.parse(JSON.stringify(section))
}

async function loadAdminData() {
  if (!token.value) return
  adminError.value = ''
  adminLoading.value = true
  try {
    const [sectionData, siteData, rateData, inquiryData] = await Promise.all([
      getAdminSections(token.value),
      getShoppingSites(token.value),
      getRate(token.value),
      getInquiries(token.value),
    ])
    sections.value = sectionData
    adminSites.value = siteData
    rate.value = rateData
    inquiries.value = inquiryData
    if (!selectedSection.value && sectionData.length) cloneSection(sectionData[0])
  } catch (error) {
    adminError.value = '관리자 데이터를 불러오지 못했습니다. 다시 로그인해 주세요.'
  } finally {
    adminLoading.value = false
  }
}

async function saveSelectedSection() {
  if (!token.value || !selectedSection.value) return
  const saved = await updateSection(token.value, selectedSection.value)
  sections.value = sections.value.map((section) => (section.id === saved.id ? saved : section))
  selectedSection.value = JSON.parse(JSON.stringify(saved))
  adminMessage.value = '콘텐츠 섹션이 저장되었습니다.'
  await loadPublicContent()
}

async function saveSite() {
  if (!token.value) return
  await saveShoppingSite(token.value, siteDraft)
  siteDraft.id = undefined
  siteDraft.name = ''
  siteDraft.url = ''
  siteDraft.displayOrder = adminSites.value.length + 1
  adminSites.value = await getShoppingSites(token.value)
  await loadPublicContent()
}

async function removeSite(site: ShoppingSite) {
  if (!token.value || !site.id) return
  await deleteShoppingSite(token.value, site.id)
  adminSites.value = await getShoppingSites(token.value)
  await loadPublicContent()
}

function editSite(site: ShoppingSite) {
  Object.assign(siteDraft, site)
}

async function saveRate() {
  if (!token.value || !rate.value) return
  rate.value = await updateRate(token.value, rate.value)
  adminMessage.value = '요율 정보가 저장되었습니다.'
  await loadPublicContent()
}

async function setInquiryStatus(item: Inquiry, status: string) {
  if (!token.value || !item.id) return
  const updated = await updateInquiryStatus(token.value, item.id, status)
  inquiries.value = inquiries.value.map((current) => (current.id === updated.id ? updated : current))
}

onMounted(async () => {
  await loadPublicContent()
  if (token.value) await loadAdminData()
})
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <a class="brand" href="#top" @click="page = 'site'">
        <span class="brand-mark">KD</span>
        <span>
          <strong>KD Express</strong>
          <small>Korea - Laos logistics</small>
        </span>
      </a>
      <nav class="nav-actions">
        <button class="ghost" :class="{ active: locale === 'lo' }" @click="locale = 'lo'">ລາວ</button>
        <button class="ghost" :class="{ active: locale === 'en' }" @click="locale = 'en'">EN</button>
        <button class="ghost" :class="{ active: locale === 'ko' }" @click="locale = 'ko'">한국어</button>
        <button class="pill" @click="page = page === 'site' ? 'admin' : 'site'">
          {{ page === 'site' ? 'Admin' : 'Website' }}
        </button>
      </nav>
    </header>

    <main v-if="page === 'site'" id="top">
      <section class="hero-section">
        <div class="hero-copy">
          <p class="eyebrow">KD EXPRESS</p>
          <h1>{{ tr(hero).title }}</h1>
          <p class="hero-subtitle">{{ tr(hero).subtitle }}</p>
          <p>{{ tr(hero).body }}</p>
          <div class="hero-actions">
            <a class="primary-button" :href="tr(hero).ctaHref || '#inquiry'">{{ tr(hero).ctaLabel || 'Start' }}</a>
            <button class="secondary-button" @click="loadPublicContent">{{ locale === 'lo' ? 'ໂຫຼດຂໍ້ມູນໃໝ່' : 'Refresh content' }}</button>
          </div>
        </div>
        <div class="hero-card">
          <img src="/visuals/kd-hero.svg" alt="KD Express Korea to Laos delivery" />
        </div>
      </section>

      <div v-if="publicLoading" class="notice">{{ locale === 'lo' ? 'ກຳລັງໂຫຼດ...' : locale === 'ko' ? '콘텐츠를 불러오는 중...' : 'Loading content...' }}</div>
      <div v-if="publicError" class="notice warning">{{ publicError }}</div>

      <section class="sites-panel">
        <div>
          <p class="eyebrow">Shopping</p>
          <h2>{{ tr(content.sections.find((section) => section.slug === 'shopping-sites')).title || 'Shopping sites' }}</h2>
        </div>
        <div class="site-grid">
          <a v-for="site in content.shoppingSites" :key="site.name" :href="site.url" target="_blank" rel="noreferrer" class="site-card">
            <strong>{{ site.name }}</strong>
            <small>{{ site.url.replace('https://', '') }}</small>
          </a>
        </div>
      </section>

      <section v-for="section in mainSections" :key="section.slug" class="content-section" :class="`section-${section.slug}`">
        <div class="section-heading">
          <p class="eyebrow">{{ section.sectionType }}</p>
          <h2>{{ tr(section).title }}</h2>
          <p v-if="tr(section).subtitle">{{ tr(section).subtitle }}</p>
        </div>

        <div class="section-layout">
          <div class="section-copy">
            <div v-if="section.slug === 'fees' && content.rate" class="rate-grid">
              <article>
                <span>{{ locale === 'lo' ? 'ຄ່າບໍລິການ' : 'Service fee' }}</span>
                <strong>{{ content.rate.servicePercent }}%</strong>
              </article>
              <article>
                <span>{{ locale === 'lo' ? 'ທົ່ວໄປ' : 'General goods' }}</span>
                <strong>${{ content.rate.generalRateUsd }}/kg</strong>
              </article>
              <article>
                <span>{{ locale === 'lo' ? 'ພິເສດ' : 'Special goods' }}</span>
                <strong>${{ content.rate.specialRateUsd }}/kg</strong>
              </article>
              <article>
                <span>{{ locale === 'lo' ? 'ຈຳກັດຕໍ່ຄັ້ງ' : 'Max order' }}</span>
                <strong>${{ content.rate.maxOrderUsd }}</strong>
              </article>
            </div>

            <ol v-if="['how-to-order', 'shipping-process', 'delivery-time'].includes(section.slug)" class="step-list">
              <li v-for="item in stepsFor(section)" :key="item">{{ item }}</li>
            </ol>
            <div v-else-if="section.slug === 'restricted-items'" class="detail-card-grid">
              <article v-for="item in restrictedDetails[locale]" :key="item.title" class="detail-card">
                <strong>{{ item.title }}</strong>
                <p>{{ item.body }}</p>
              </article>
            </div>
            <div v-else-if="section.slug === 'exchange-rates'" class="finance-panel">
              <div class="exchange-card-grid">
                <article v-for="item in exchangeRateCards[locale]" :key="item.currency" class="exchange-card">
                  <strong>{{ item.currency }}</strong>
                  <small>{{ item.note }}</small>
                  <span>{{ locale === 'lo' ? 'ຊື້' : locale === 'ko' ? '매입' : 'Buy' }} {{ item.buy }}</span>
                  <span>{{ locale === 'lo' ? 'ຂາຍ' : locale === 'ko' ? '매도' : 'Sell' }} {{ item.sell }}</span>
                </article>
              </div>
              <p class="section-body">{{ tr(section).body }}</p>
            </div>
            <div v-else-if="section.slug === 'membership'" class="membership-panel">
              <div class="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th v-for="header in membershipHeaders[locale]" :key="header">{{ header }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in membershipRows" :key="row[0]">
                      <td v-for="cell in row" :key="cell">{{ cell }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="detail-card-grid">
                <article v-for="field in membershipFields[locale]" :key="field.label" class="detail-card">
                  <strong>{{ field.label }}</strong>
                  <p>{{ field.body }}</p>
                </article>
              </div>
            </div>
            <p v-else class="section-body">{{ tr(section).body }}</p>
          </div>

          <aside v-if="imagesFor(section).length" class="visual-stack">
            <figure v-for="image in imagesFor(section)" :key="image.src">
              <img :src="image.src" :alt="image.caption" loading="lazy" />
              <figcaption>{{ image.caption }}</figcaption>
            </figure>
          </aside>
        </div>
      </section>

      <section id="inquiry" class="inquiry-section">
        <div>
          <p class="eyebrow">Request</p>
          <h2>{{ tr(inquirySection).title || (locale === 'lo' ? 'ສົ່ງລິ້ງສິນຄ້າ' : 'Send a product link') }}</h2>
          <p>{{ tr(inquirySection).subtitle }}</p>
        </div>
        <form class="inquiry-form" @submit.prevent="sendInquiry">
          <input v-model="inquiry.customerName" required :placeholder="locale === 'lo' ? 'ຊື່' : 'Name'" />
          <input v-model="inquiry.phone" required :placeholder="locale === 'lo' ? 'ເບີໂທ' : 'Phone number'" />
          <input v-model="inquiry.productUrl" required type="url" placeholder="https://" />
          <textarea v-model="inquiry.note" :placeholder="locale === 'lo' ? 'ສີ, ຂະໜາດ, ຈຳນວນ ຫຼື ໝາຍເຫດ' : 'Color, size, quantity, or notes'"></textarea>
          <button class="primary-button" :disabled="inquirySending">{{ tr(inquirySection).ctaLabel || 'Submit' }}</button>
          <p v-if="inquirySent" class="success">{{ locale === 'lo' ? 'ສົ່ງຄຳຂໍແລ້ວ.' : 'Request submitted.' }}</p>
        </form>
      </section>
    </main>

    <main v-else class="admin-page">
      <section v-if="!token" class="admin-login">
        <h1>관리자 로그인</h1>
        <p>초기 계정은 README의 환경변수 안내에 따라 변경할 수 있습니다.</p>
        <form @submit.prevent="doLogin">
          <input v-model="loginForm.username" autocomplete="username" placeholder="Username" />
          <input v-model="loginForm.password" autocomplete="current-password" type="password" placeholder="Password" />
          <button class="primary-button" :disabled="adminLoading">로그인</button>
        </form>
        <p v-if="adminError" class="notice warning">{{ adminError }}</p>
      </section>

      <section v-else class="admin-dashboard">
        <div class="admin-header">
          <div>
            <p class="eyebrow">Admin</p>
            <h1>콘텐츠 관리자</h1>
            <p>{{ adminUsername }} 계정으로 로그인됨</p>
          </div>
          <button class="secondary-button" @click="logout">로그아웃</button>
        </div>

        <div class="tab-row">
          <button :class="{ active: adminTab === 'content' }" @click="adminTab = 'content'">콘텐츠</button>
          <button :class="{ active: adminTab === 'sites' }" @click="adminTab = 'sites'">쇼핑몰</button>
          <button :class="{ active: adminTab === 'rates' }" @click="adminTab = 'rates'">요율</button>
          <button :class="{ active: adminTab === 'inquiries' }" @click="adminTab = 'inquiries'">문의</button>
        </div>

        <p v-if="adminLoading" class="notice">관리자 데이터를 불러오는 중...</p>
        <p v-if="adminError" class="notice warning">{{ adminError }}</p>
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
              <label>CTA label<input v-model="translation.ctaLabel" /></label>
              <label>CTA href<input v-model="translation.ctaHref" /></label>
            </div>
            <button class="primary-button">섹션 저장</button>
          </form>
        </div>

        <div v-if="adminTab === 'sites'" class="editor-card">
          <form class="inline-form" @submit.prevent="saveSite">
            <input v-model="siteDraft.name" required placeholder="Name" />
            <input v-model="siteDraft.url" required placeholder="URL" />
            <input v-model.number="siteDraft.displayOrder" required type="number" placeholder="Order" />
            <button class="primary-button">저장</button>
          </form>
          <div class="admin-table">
            <div v-for="site in adminSites" :key="site.id" class="table-row">
              <span>{{ site.displayOrder }}</span>
              <strong>{{ site.name }}</strong>
              <small>{{ site.url }}</small>
              <button @click="editSite(site)">수정</button>
              <button @click="removeSite(site)">삭제</button>
            </div>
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
          <div v-if="!inquiries.length" class="empty-state">문의가 아직 없습니다.</div>
          <div v-for="item in inquiries" :key="item.id" class="inquiry-row">
            <div>
              <strong>{{ item.customerName }}</strong>
              <p>{{ item.phone }} · {{ item.productUrl }}</p>
              <small>{{ item.note }}</small>
            </div>
            <select :value="item.status" @change="setInquiryStatus(item, ($event.target as HTMLSelectElement).value)">
              <option>NEW</option>
              <option>CONTACTED</option>
              <option>DONE</option>
            </select>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

import type { Locale } from './types'

export const shops = [
  { name: 'Gmarket', url: 'https://www.gmarket.co.kr', logo: '/shops/gmarket.svg' },
  { name: 'Coupang', url: 'https://www.coupang.com', logo: '/shops/coupang.svg' },
  { name: 'Auction', url: 'https://www.auction.co.kr', logo: '/shops/auction.svg' },
  { name: 'Naver', url: 'https://shopping.naver.com', logo: '/shops/naver.svg' },
  { name: 'Musinsa', url: 'https://www.musinsa.com', logo: '/shops/musinsa.svg' },
  { name: '11st', url: 'https://www.11st.co.kr', logo: '/shops/11st.svg' },
  { name: 'SSG.COM', url: 'https://www.ssg.com', logo: '/shops/ssg.svg' },
]

type OrderShot = { src: string } & Record<Locale, string>

export const orderGuide: {
  title: Record<Locale, string>
  body: Record<Locale, string>
  shots: OrderShot[]
}[] = [
  {
    title: { lo: 'ແປໜ້າຮ້ານຄ້າ', en: 'Translate the shop page', ko: '쇼핑몰 페이지를 번역한다' },
    body: {
      lo: 'ເວັບໄຊເກົາຫຼີຂຽນເປັນພາສາເກົາຫຼີ. ກົດປຸ່ມແປພາສາມຸມເທິງຂວາ ຫຼື ໃນເມນູຂອງບຣາວເຊີ. ຖ້າຮ້ານບໍ່ໄດ້ແປເອງ ໃຫ້ໃຊ້ Google Translate.',
      en: 'Korean shops are written in Korean. Tap the translate mark at the top right, or open it from the browser menu. If the shop does not translate the page, use Google Translate.',
      ko: '한국 쇼핑몰은 한국어로 되어 있습니다. 오른쪽 위 번역 표시를 누르거나, 브라우저 메뉴에서 번역을 엽니다. 쇼핑몰이 직접 번역하지 않으면 Google Translate를 사용합니다.',
    },
    shots: [
      { src: '/made/kd-easy-translate-button.jpg', lo: 'ເຄື່ອງໝາຍນີ້ແມ່ນປຸ່ມແປພາສາ.', en: 'This mark is the translate button.', ko: '이 표시가 번역 버튼입니다.' },
      { src: '/made/kd-easy-translate-menu.jpg', lo: 'ກົດແລ້ວລາຍການແປໜ້າຈະເປີດ.', en: 'Tapping it opens the translate menu.', ko: '누르면 페이지 번역 메뉴가 열립니다.' },
      { src: '/made/kd-easy-translate-setting.jpg', lo: 'ເລືອກວ່າຈະແປໜ້ານີ້ ຫຼື ບໍ່.', en: 'Choose whether this page should be translated.', ko: '이 페이지를 번역할지 설정에서 고릅니다.' },
      { src: '/made/kd-easy-browser-menu.jpg', lo: 'ເມນູຈຸດສາມຈຸດກໍມີການແປພາສາ.', en: 'The three-dot browser menu also has translate.', ko: '오른쪽 위 점 세 개 메뉴에도 번역이 있습니다.' },
    ],
  },
  {
    title: { lo: 'ເປີດສິນຄ້າຈາກໝວດ', en: 'Open a product from the categories', ko: '카테고리에서 상품을 연다' },
    body: {
      lo: 'ກົດເມນູມຸມເທິງຊ້າຍ ເພື່ອເລືອກປະເພດ. ກົດສິນຄ້າ ແລ້ວເຂົ້າໜ້າລາຍລະອຽດ.',
      en: 'Tap the menu at the top left and choose a category. Tap a product to open its detail page.',
      ko: '왼쪽 위 메뉴를 눌러 상품 종류를 고릅니다. 상품을 누르면 상세 페이지로 들어갑니다.',
    },
    shots: [
      { src: '/made/kd-easy-shop-menu.jpg', lo: 'ຂີດສາມຂີດມຸມເທິງຊ້າຍແມ່ນເມນູ.', en: 'The three lines at the top left are the menu.', ko: '왼쪽 위 줄 세 개가 메뉴입니다.' },
      { src: '/made/kd-easy-categories.jpg', lo: 'ກົດໄອຄອນໝວດເພື່ອຊອກສິນຄ້າ.', en: 'Tap a category icon to find products.', ko: '카테고리 아이콘을 눌러 상품을 찾습니다.' },
      { src: '/made/kd-easy-product-list.jpg', lo: 'ກົດສິນຄ້າເພື່ອເຂົ້າໜ້າລາຍລະອຽດ.', en: 'Tap a product to open its detail page.', ko: '상품을 누르면 상세 페이지로 들어갑니다.' },
    ],
  },
  {
    title: { lo: 'ກວດສີ ຂະໜາດ ຈຳນວນ ແລະ ລາຄາ', en: 'Check color, size, quantity, and price', ko: '색상, 사이즈, 수량과 가격을 확인한다' },
    body: {
      lo: 'ໃນໜ້າລາຍລະອຽດ ໃຫ້ເລືອກສີ ຂະໜາດ ແລະ ຈຳນວນ. ໃສ່ກະຕ່າ ຫຼື ສັ່ງຊື້ເລີຍ. ກວດລາຍລະອຽດ ແລະ ລາຄາກ່ອນໄປຂັ້ນຕໍ່ໄປ.',
      en: 'On the detail page, choose color, size, and quantity. Add it to the cart or buy it now. Check the details and the price before you continue.',
      ko: '상세 페이지에서 색상, 사이즈, 수량을 정합니다. 장바구니에 담거나 바로 주문합니다. 내용과 가격을 확인한 뒤에 다음으로 갑니다.',
    },
    shots: [
      { src: '/made/kd-easy-price.jpg', lo: 'ເບິ່ງລາຄາ. ວົງແດງແມ່ນປຸ່ມແບ່ງປັນ.', en: 'Read the price. The red circle is the share button.', ko: '가격을 확인합니다. 빨간 원이 공유 버튼입니다.' },
      { src: '/made/kd-easy-cart.jpg', lo: 'ລຸ່ມສຸດມີກະຕ່າ ແລະ ປຸ່ມສັ່ງຊື້.', en: 'The bottom has the cart and the buy button.', ko: '맨 아래에 장바구니와 구매하기가 있습니다.' },
      { src: '/made/kd-easy-actions.jpg', lo: 'ລາຄາ, ການແບ່ງປັນ, ກະຕ່າ ແລະ ການສັ່ງຊື້ຢູ່ໜ້າດຽວກັນ.', en: 'Price, share, cart, and buy are on the same screen.', ko: '가격, 공유, 장바구니, 구매하기가 한 화면에 있습니다.' },
    ],
  },
  {
    title: { lo: 'ສົ່ງລິ້ງໃຫ້ KD Express', en: 'Send the link to KD Express', ko: '링크를 복사해 KD Express에 보낸다' },
    body: {
      lo: 'ຄັດລອກທີ່ຢູ່ສິນຄ້າໃນໜ້າຕ່າງແບ່ງປັນແລ້ວສົ່ງໃຫ້ KD Express, ຫຼັງກວດສິນຄ້າ ລາຄາ ແລະ ຈຳນວນ ຈະດຳເນີນການສັ່ງຊື້ ແລະ ຊຳລະ.',
      en: 'Copy the product address from the share window and send it to KD Express, and after the product, price, and quantity are checked, purchase and payment proceed.',
      ko: '공유 창의 상품 주소를 복사해 보내면, 상품·가격·수량 확인 후 구매와 결제를 진행합니다.',
    },
    shots: [
      { src: '/made/kd-order-share.jpg', lo: 'ຄັດລອກທີ່ຢູ່ໃນໜ້າຕ່າງແບ່ງປັນ.', en: 'Copy the address in the share window.', ko: '공유하기 창의 주소를 복사합니다.' },
      { src: '/made/kd-order-send.jpg', lo: 'ວາງທີ່ຢູ່ນັ້ນໃສ່ແຊັດ KD Express ແລ້ວສົ່ງ.', en: 'Paste that address into the KD Express chat and send it.', ko: '복사한 주소를 KD Express 대화에 붙여 넣고 보냅니다.' },
    ],
  },
]

export const restricted: Record<Locale, { title: string; body: string }[]> = {
  lo: [
    { title: 'ລະເບີດ / ວັດຖຸໄຟ', body: 'ກະສຸນ, ພະລຸ, ລູກລະເບີດຄວັນ' },
    { title: 'ອາຍແກັສ', body: 'ໄຟແຊັກແກັສ, ສະເປຣ, ແກັສບູທານ, ຖັງດັບເພີງ, LPG' },
    { title: 'ຂອງແຫຼວໄວໄຟ', body: 'ສີທາ, ເຫຼົ້າ, ນ້ຳລ້າງສີ, ນ້ຳມັນເບັນຊິນ' },
    { title: 'ຂອງແຂງໄວໄຟ', body: 'ໄມ້ຂີດໄຟ, ຖ່ານຈູດ, ຖ່ານປີ້ງ' },
    { title: 'ວັດຖຸອອກຊິໄດສ໌', body: 'ຢາຟອກຂາວ, ນ້ຳຢາລ້າງຫ້ອງນ້ຳ, ນ້ຳຢາດັດຜົມ' },
    { title: 'ວັດຖຸເປັນພິດ / ຕິດເຊື້ອ', body: 'ຢາຂ້າຫຍ້າ, ຢາຂ້າແມງໄມ້, ວັດຖຸຕິດເຊື້ອ' },
    { title: 'ວັດຖຸກຳມັນຕະລັງສີ', body: 'ໄອໂຊໂຕບກຳມັນຕະລັງສີ, ອຸປະກອນທົດສອບລັງສີ' },
    { title: 'ວັດຖຸກັດກ່ອນ', body: 'ອາຊິດ, ໝໍ້ໄຟ, ເຄື່ອງວັດແທກອຸນຫະພູມປອດ' },
    { title: 'ອື່ນໆ', body: 'ຖ່ານລິທຽມ, Power Bank, ນ້ຳກ້ອນແຫ້ງ, ບຸຫລີ່ໄຟຟ້າ' },
  ],
  en: [
    { title: 'Explosives', body: 'Ammunition, fireworks, smoke bombs' },
    { title: 'Gas', body: 'Gas lighters, sprays, butane, extinguishers, LPG' },
    { title: 'Flammable liquids', body: 'Paint, alcohol, thinner, gasoline' },
    { title: 'Flammable solids', body: 'Matches, fire-starter charcoal, grill charcoal' },
    { title: 'Oxidizers', body: 'Bleach, toilet cleaner, perm solution' },
    { title: 'Toxic or infectious', body: 'Herbicide, insecticide, infectious material' },
    { title: 'Radioactive', body: 'Radioactive isotopes, radiation test equipment' },
    { title: 'Corrosives', body: 'Acid, batteries, mercury thermometers' },
    { title: 'Other', body: 'Lithium batteries, power banks, dry ice, e-cigarettes' },
  ],
  ko: [
    { title: '폭발물 / 발화물', body: '탄약, 폭죽, 연막탄' },
    { title: '가스', body: '가스 라이터, 스프레이, 부탄가스, 소화기, LPG' },
    { title: '인화성 액체', body: '페인트, 주류, 시너, 휘발유' },
    { title: '인화성 고체', body: '성냥, 착화탄, 구이용 숯' },
    { title: '산화성 물질', body: '표백제, 변기 세정제, 파마약' },
    { title: '독성 / 감염성', body: '제초제, 살충제, 감염성 물질' },
    { title: '방사성 물질', body: '방사성 동위원소, 방사선 시험 장비' },
    { title: '부식성 물질', body: '산, 배터리, 수은 온도계' },
    { title: '기타', body: '리튬 배터리, 보조배터리, 드라이아이스, 전자담배' },
  ],
}

export const shipping: Record<Locale, string[]> = {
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
    'Find the product on a Korean shopping site.',
    'Save the item and submit the purchase request.',
    'Check whether it can be purchased, then place the order.',
    'After confirmation, transfer payment at the BCEL rate within 2 hours.',
    'Receive the purchase confirmation, delivery schedule, and other documents.',
    'Ship from Korea by international post.',
    'Receive it in Laos and connect a domestic carrier. Domestic freight is paid on arrival.',
  ],
  ko: [
    '한국 쇼핑몰에서 원하는 상품을 확인합니다.',
    '주문할 상품을 저장하고 주문 요청을 전달합니다.',
    '구매 가능 여부를 확인한 뒤 주문합니다.',
    '주문 확인 후 BCEL 환율로 2시간 안에 입금합니다.',
    '구매확인서, 배송 일정, 기타 서류를 받습니다.',
    '한국에서 국제우편으로 발송합니다.',
    '라오스에서 수령하고 국내 배송사와 연결합니다. 국내 배송비는 도착지에서 결제합니다.',
  ],
}

export const rates = [
  { currency: 'USD', name: { lo: 'ໂດລາສະຫະລັດ', en: 'US dollar', ko: '미국 달러' }, unit: { lo: 'ກີບ', en: 'kip', ko: '킵' }, digits: 0 },
  { currency: 'KRW', name: { lo: 'ວອນເກົາຫຼີ', en: 'Korean won', ko: '한국 원화' }, unit: { lo: 'ວອນ', en: 'won', ko: '원' }, digits: 0 },
  { currency: 'EUR', name: { lo: 'ເອີໂຣ', en: 'Euro', ko: '유로' }, unit: { lo: 'ເອີໂດ', en: 'euro', ko: '유로' }, digits: 4 },
  { currency: 'THB', name: { lo: 'ບາດໄທ', en: 'Thai baht', ko: '태국 바트' }, unit: { lo: 'ບາດ', en: 'baht', ko: '바트' }, digits: 2 },
]

export const schedule: Record<Locale, { when: string; what: string }[]> = {
  lo: [
    { when: 'ພຸດ / ພະຫັດເຊົ້າ', what: 'ສິນຄ້າຕ້ອງມາຮອດສາງກ່ອນເວລານີ້.' },
    { when: 'ສຸກ / ຈັນ', what: 'ຖ້ຽວບິນລາວແອລາຍ ຂົນສົ່ງໄປລາວ.' },
    { when: 'ຈັນ / ອັງຄານ', what: 'ຮັບເຄື່ອງ ແລະ ເຊື່ອມຕໍ່ບໍລິສັດຂົນສົ່ງພາຍໃນ.' },
  ],
  en: [
    { when: 'Wed / Thu morning', what: 'Goods need to reach the warehouse before this cutoff.' },
    { when: 'Fri / Mon', what: 'Lao Airlines flight carries the shipment to Laos.' },
    { when: 'Mon / Tue', what: 'Receive the goods and connect a domestic carrier.' },
  ],
  ko: [
    { when: '수요일 / 목요일 오전', what: '이 시간 전에 상품이 창고에 도착해야 합니다.' },
    { when: '금요일 / 월요일', what: '라오항공 편으로 라오스로 운송합니다.' },
    { when: '월요일 / 화요일', what: '물건을 수령하고 국내 배송사와 연결합니다.' },
  ],
}

export const refund: Record<Locale, string[]> = {
  lo: [
    'ສິນຄ້າທີ່ມາຮອດຈາກເກົາຫຼີ ຈະຖືກຂົນສົ່ງຕໍ່ຕາມສະພາບເດີມ.',
    'ຖ້າຕ້ອງການກວດສອບສິນຄ້າ ໃຫ້ແຈ້ງລ່ວງໜ້າ ເພື່ອເປີດກວດກ່ອນຈັດສົ່ງ.',
    'ຫາກພົບບັນຫາຈາກການກວດສອບ ສາມາດສົ່ງຄືນ, ປ່ຽນ ຫຼື ຍົກເລີກໄດ້.',
    'ຫາກບໍ່ໄດ້ແຈ້ງລ່ວງໜ້າ ຫຼັງເຄື່ອງຮອດລາວແລ້ວ ຈະບໍ່ສາມາດຮ້ອງເອົາຄ່າຊົດເຊີຍ ຫຼື ຄືນເງິນໄດ້.',
    'ຍົກເລີກໄດ້ກ່ອນສິນຄ້າອອກຈາກສະໜາມບິນເກົາຫຼີ ແຕ່ຄ່າບໍລິການສັ່ງຊື້ 10% ຈະບໍ່ຄືນ.',
    'ສິນຄ້າສັ່ງເປັນສ່ວນຕົວ ສາມາດນັດວັນສົ່ງຄືນໄດ້ໂດຍປຶກສາພະນັກງານຂົນສົ່ງໂດຍກົງ.',
  ],
  en: [
    'Goods arriving from Korea are forwarded in their original condition.',
    'Ask in advance if you want the parcel opened and checked before delivery.',
    'If inspection finds a problem, return, exchange, or cancellation may be possible.',
    'Without advance notice, compensation or a refund is not available after arrival in Laos.',
    'An order can be cancelled before it leaves the Korean airport, but the 10% purchase service fee is not refunded.',
    'Custom-ordered goods can have a return date arranged directly with the carrier.',
  ],
  ko: [
    '한국에서 도착한 상품은 원래 상태 그대로 전달됩니다.',
    '검수가 필요하면 미리 알려 배송 전에 열어 확인합니다.',
    '검수에서 문제가 확인되면 반품, 교환, 취소가 가능할 수 있습니다.',
    '미리 알리지 않으면 라오스 도착 후 보상이나 환불을 요청할 수 없습니다.',
    '한국 공항을 떠나기 전에는 취소할 수 있지만 구매 서비스 수수료 10%는 환불되지 않습니다.',
    '맞춤 주문 상품은 운송 담당자와 직접 상의해 반송 일정을 잡을 수 있습니다.',
  ],
}

export const members = [
  ['KDEX0018', 'MINJAE / LEE', '020-5903-7921', '8', 'XXXXX, XXXXX'],
  ['KDEX0019', 'KING / DOM', '020-XXXX-XXX', 'X', 'XXXXX, XXXXX'],
  ['KDEX0035', 'XXXXX / XXXXXX', '020-XXXX-XXX', 'X', 'XXXXX, XXXXX'],
]

export const memberFields: Record<Locale, { label: string; body: string }[]> = {
  lo: [
    { label: 'ເລກສະມາຊິກ', body: 'ໃຊ້ບັນທຶກຄຳຮ້ອງຂໍພິເສດ ຫຼື ລາຍລະອຽດເພີ່ມເຕີມຕອນສັ່ງຊື້ ແລ້ວດຳເນີນການຈັດສົ່ງ.' },
    { label: 'ຊື່ສະມາຊິກ', body: 'ຈຳເປັນສຳລັບການແຍກເຄື່ອງເມື່ອສິນຄ້າຮອດ.' },
    { label: 'ເບີໂທລະສັບ', body: 'ໃຊ້ແຈ້ງຂໍ້ມູນການຈັດສົ່ງ ແລະ ການຮອດຂອງເຄື່ອງ.' },
    { label: 'ທີ່ຢູ່ສະມາຊິກ', body: 'ຈຳເປັນຖ້າຕ້ອງການໃຫ້ຈັດສົ່ງພາຍໃນປະເທດ.' },
  ],
  en: [
    { label: 'Member number', body: 'Records a special request or extra details at order time, then the delivery proceeds with that number.' },
    { label: 'Member name', body: 'Needed to separate parcels when the goods arrive.' },
    { label: 'Phone', body: 'Used to notify delivery status and arrival.' },
    { label: 'Address', body: 'Needed when domestic delivery inside Laos is requested.' },
  ],
  ko: [
    { label: '회원번호', body: '주문 시 특별 요청이나 추가 내용을 기록하고, 그 번호로 배송을 진행합니다.' },
    { label: '회원 이름', body: '상품이 도착했을 때 누구의 물건인지 구분하는 데 필요합니다.' },
    { label: '전화번호', body: '배송 안내와 도착 알림에 사용합니다.' },
    { label: '주소', body: '라오스 국내 배송이 필요할 때 필요합니다.' },
  ],
}

export const labels = {
  lo: {
    nav: [
      ['#order', 'ສັ່ງຊື້'],
      ['#fees', 'ຄ່າໃຊ້ຈ່າຍ'],
      ['#restricted', 'ຫ້າມ'],
      ['#shipping', 'ຂົນສົ່ງ'],
      ['#rates', 'ອັດຕາ'],
      ['#time', 'ເວລາ'],
      ['#policy', 'ນະໂຍບາຍ'],
      ['#members', 'ສະມາຊິກ'],
    ],
    heroKicker: 'KD EXPRESS',
    heroTitle: 'ບໍລິການສັ່ງຊື້ ແລະ ຂົນສົ່ງສິນຄ້າ ເກົາຫຼີ - ລາວ',
    heroBody: 'ຄູ່ມືການນຳໃຊ້ບໍລິການ KD Express. ບໍລິການສັ່ງຊື້ - ຂົນສົ່ງສິນຄ້າຢ່າງມືອາຊີບ.',
    cta: 'ສອບຖາມ',
    shopsTitle: 'ເວັບໄຊສຳລັບສັ່ງຊື້',
    shopsBody: 'ເຂົ້າເວັບໄຊທີ່ສົນໃຈ, ບັນທຶກສິນຄ້າ, ແລ້ວສົ່ງລິ້ງໃຫ້ KD EXPRESS.',
    orderTitle: 'ວິທີການສັ່ງຊື້',
    feesTitle: 'ຄ່າບໍລິການ',
    feesNote: 'ຄ່າບໍລິການສັ່ງຊື້ ແລະ ຄ່າຂົນສົ່ງ = 10% ຂອງມູນຄ່າສິນຄ້າ. ຖ້າຄ່າຂົນສົ່ງຕົວຈິງສູງກວ່າ 10% ຈະຄິດເພີ່ມ. ນ້ຳໜັກປະລິມາດ = ກວ້າງ x ຍາວ x ສູງ x 0.00022. ໃຊ້ຄ່າທີ່ສູງກວ່າລະຫວ່າງນ້ຳໜັກຈິງ ແລະ ນ້ຳໜັກປະລິມາດ. ໂອນເງິນພາຍໃນ 2 ຊົ່ວໂມງ. ຄ່າບໍລິການລວມຢູ່ໃນຄ່າຂົນສົ່ງແລ້ວ.',
    feeCards: [
      ['10%', 'ຂອງມູນຄ່າສິນຄ້າ'],
      ['$12', 'ທົ່ວໄປ / 1kg'],
      ['$16', 'ພິເສດ / 1kg'],
      ['$150', 'ສູງສຸດຕໍ່ຄັ້ງ'],
    ],
    banTitle: 'ຫ້າມຂົນສົ່ງທາງອາກາດ',
    banNote: 'ອີງຕາມກົດໝາຍການບິນສາກົນ ICAO ແລະ ກົດໝາຍການບິນພາຍໃນປະເທດ.',
    shipTitle: 'ຂະບວນການຂົນສົ່ງ',
    rateTitle: 'ອັດຕາແລກປ່ຽນປະຈຳວັນ',
    rateBasis: 'ຕໍ່ 1 ໂດລາ',
    buy: 'ຊື້',
    sell: 'ຂາຍ',
    kip: 'ກີບ',
    timeTitle: 'ໄລຍະເວລາການຂົນສົ່ງ',
    timeNotes: ['ເວລາແຕກຕ່າງກັນຕາມປະເພດສິນຄ້າ.', 'ຈັດສົ່ງພາຍໃນເກົາຫຼີ ສະເລ່ຍ 2-3 ວັນ.', 'ສິນຄ້າສັ່ງທຳພິເສດ ຫຼື ນຳເຂົ້າ 15-20 ວັນ.'],
    policyTitle: 'ສົ່ງຄືນ ແລະ ຄືນເງິນ',
    memberTitle: 'ລະບົບເລກສະມາຊິກ',
    memberBody: 'ລົງທະບຽນລາຍບຸກຄົນ ຫຼື ຮັບເລກສະມາຊິກ. ຕົວຢ່າງ: KDEX0018.',
    headers: ['ເລກສະມາຊິກ', 'ຊື່', 'ເບີໂທລະສັບ', 'ຈຳນວນຄັ້ງ', 'ທີ່ຢູ່'],
    requestTitle: 'ສອບຖາມ',
    requestBody: 'ໃສ່ຊື່, ເບີໂທ, URL ແລະ ລາຍລະອຽດເຊັ່ນ ສີ ຂະໜາດ ຈຳນວນ.',
    memberNumber: 'ເລກສະມາຊິກ',
    lookup: 'ຄົ້ນຫາ',
    memberMissing: 'ບໍ່ພົບເລກສະມາຊິກນີ້.',
    name: 'ຊື່',
    phone: 'ເບີໂທ',
    note: 'ລາຍລະອຽດເພີ່ມເຕີມ',
    send: 'ສົ່ງຄຳຂໍ',
    sent: 'ສົ່ງຄຳຂໍແລ້ວ.',
    fail: 'ສົ່ງບໍ່ໄດ້. ລອງໃໝ່.',
    admin: 'Admin',
  },
  en: {
    nav: [
      ['#order', 'Order'],
      ['#fees', 'Fees'],
      ['#restricted', 'Restricted'],
      ['#shipping', 'Shipping'],
      ['#rates', 'Rates'],
      ['#time', 'Timing'],
      ['#policy', 'Policy'],
      ['#members', 'Members'],
    ],
    heroKicker: 'KD EXPRESS',
    heroTitle: 'Korea to Laos purchasing and delivery',
    heroBody: 'The KD Express service guide for buying from Korean shops and shipping to Laos.',
    cta: 'Inquiry',
    shopsTitle: 'Shops for ordering',
    shopsBody: 'Open the shop you want, save the product, and send the link to KD EXPRESS.',
    orderTitle: 'How to order',
    feesTitle: 'Service fees',
    feesNote: 'Purchase service and shipping equal 10% of the product value. A higher real shipping cost is charged separately. Volumetric weight = width x length x height x 0.00022. The higher of actual and volumetric weight is used. Pay within 2 hours. The purchase service fee is already included in the shipping fee.',
    feeCards: [
      ['10%', 'of product value'],
      ['$12', 'general / 1kg'],
      ['$16', 'special / 1kg'],
      ['$150', 'maximum per order'],
    ],
    banTitle: 'Prohibited by air',
    banNote: 'Based on ICAO international aviation rules and domestic aviation law.',
    shipTitle: 'Shipping process',
    rateTitle: 'Daily exchange rate',
    rateBasis: 'Per 1 US dollar',
    buy: 'Buy',
    sell: 'Sell',
    kip: 'kip',
    timeTitle: 'Delivery time',
    timeNotes: ['Timing changes with the product type.', 'Delivery inside Korea averages 2-3 days.', 'Made-to-order or imported goods take 15-20 days.'],
    policyTitle: 'Returns and refunds',
    memberTitle: 'Member number system',
    memberBody: 'Register individually or receive a member number. Example: KDEX0018.',
    headers: ['Member number', 'Name', 'Phone', 'Times used', 'Address'],
    requestTitle: 'Inquiry',
    requestBody: 'Add your name, phone, URL, and details such as color, size, and quantity.',
    memberNumber: 'Member number',
    lookup: 'Look up',
    memberMissing: 'No member found for that number.',
    name: 'Name',
    phone: 'Phone',
    note: 'Extra details',
    send: 'Submit request',
    sent: 'Request sent.',
    fail: 'Could not send. Try again.',
    admin: 'Admin',
  },
  ko: {
    nav: [
      ['#order', '주문'],
      ['#fees', '비용'],
      ['#restricted', '금지'],
      ['#shipping', '배송'],
      ['#rates', '환율'],
      ['#time', '기간'],
      ['#policy', '정책'],
      ['#members', '회원'],
    ],
    heroKicker: 'KD EXPRESS',
    heroTitle: '한국-라오스 구매대행과 배송',
    heroBody: '한국 쇼핑몰에서 상품을 구매해 라오스로 보내는 KD Express 이용 안내입니다.',
    cta: '문의 사항',
    shopsTitle: '주문에 쓰는 쇼핑몰',
    shopsBody: '원하는 쇼핑몰에 들어가 상품을 저장한 뒤 링크를 KD EXPRESS에게 보냅니다.',
    orderTitle: '주문 방법',
    feesTitle: '비용과 수수료',
    feesNote: '구매 대행과 배송 수수료는 상품 금액의 10%입니다. 실제 배송비가 10%보다 크면 차액을 따로 받습니다. 부피중량 = 가로 x 세로 x 높이 x 0.00022. 실제중량과 부피중량 중 큰 값을 씁니다. 주문 요청 후 2시간 안에 입금합니다. 구매 수수료는 배송비에 포함되어 있습니다.',
    feeCards: [
      ['10%', '상품 금액 기준'],
      ['$12', '일반 상품 / 1kg'],
      ['$16', '특수 상품 / 1kg'],
      ['$150', '1회 한도'],
    ],
    banTitle: '항공 운송 금지 품목',
    banNote: '국제항공 ICAO 규정과 국내 항공 법령을 따릅니다.',
    shipTitle: '배송 진행 절차',
    rateTitle: '일일 환율',
    rateBasis: '1달러 기준',
    buy: '매입',
    sell: '매도',
    kip: '킵',
    timeTitle: '배송 기간',
    timeNotes: ['상품 종류에 따라 기간이 달라집니다.', '한국 국내 배송은 평균 2-3일입니다.', '주문 제작 또는 수입 상품은 15-20일입니다.'],
    policyTitle: '반품과 환불',
    memberTitle: '회원번호 시스템',
    memberBody: '개인 회원으로 등록하거나 회원번호를 받습니다. 예시: KDEX0018.',
    headers: ['회원번호', '이름', '전화번호', '이용 횟수', '주소'],
    requestTitle: '문의 사항',
    requestBody: '이름, 전화번호, URL과 색상, 사이즈, 수량 같은 내용을 적어 주세요.',
    memberNumber: '회원번호',
    lookup: '조회',
    memberMissing: '해당 회원번호를 찾지 못했습니다.',
    name: '이름',
    phone: '전화번호',
    note: '추가 내용',
    send: '요청 보내기',
    sent: '요청을 보냈습니다.',
    fail: '보내지 못했습니다. 다시 시도해 주세요.',
    admin: '관리자',
  },
} as const

const boardDate = /^\d{4}-\d{2}-\d{2}$/

export function rateBasisLine(locale: Locale, rateDate?: string | null): string {
  const date = rateDate?.trim() ?? ''
  if (!boardDate.test(date)) return labels[locale].rateBasis
  if (locale === 'ko') return `${date} 기준 1달러 기준`
  if (locale === 'en') return `${date} basis, per 1 US dollar`
  return `${date} ຕໍ່ 1 ໂດລາສະຫະລັດ`
}

UPDATE site_sections SET section_type = 'FINANCE' WHERE slug = 'exchange-rates';

INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label, cta_href)
SELECT id, 'ko', '한국-라오스 구매대행 및 배송 서비스', 'KD Express의 전문 구매대행·국제배송 안내', '한국 온라인 쇼핑몰에서 상품을 구매하고 라오스로 안전하게 배송받기 위한 KD Express 이용 가이드입니다.', '상품 링크 보내기', '#inquiry'
FROM site_sections WHERE slug='hero' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '주문 가능한 한국 쇼핑몰', '원하는 상품 페이지 링크를 저장해 직원에게 전달합니다', 'G마켓, 쿠팡, 옥션, 네이버 쇼핑, 무신사, 11번가, SSG 등 한국 쇼핑몰에서 원하는 상품을 찾은 뒤 URL을 KD Express에 보내면 구매 가능 여부와 비용을 확인합니다.'
FROM site_sections WHERE slug='shopping-sites' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '주문 방법', '상품 검색부터 결제 확인까지의 단계', '1. 번역 기능으로 한국 쇼핑몰 페이지를 확인합니다. 2. 카테고리에서 원하는 상품을 선택합니다. 3. 색상, 사이즈, 수량과 가격을 확인합니다. 4. 상품 URL을 복사해 KD Express에 보냅니다. 5. 직원 안내에 따라 최종 금액을 확인하고 결제합니다.'
FROM site_sections WHERE slug='how-to-order' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '비용 및 서비스 요율', '구매대행 및 배송 기준 수수료 10%', '실제 배송비가 10% 기준보다 높을 경우 추가 비용이 발생할 수 있습니다. 부피중량은 가로 x 세로 x 높이 x 0.00022로 계산하며 실제중량과 부피중량 중 큰 값을 적용합니다. 일반 상품은 kg당 $12, 특수 상품은 kg당 $16 기준이며 1회 상품 금액은 $150를 초과하지 않는 것을 기준으로 합니다.'
FROM site_sections WHERE slug='fees' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '항공 운송 금지 및 주의 품목', '주문 요청 전에 반드시 확인해야 하는 위험물 안내', '폭발물, 가스류, 인화성 액체/고체, 산화성 물질, 독성·감염성 물질, 방사성 물질, 부식성 물질, 리튬 배터리, 보조배터리, 드라이아이스, 전자담배 등은 국제항공운송 규정상 제한될 수 있습니다.'
FROM site_sections WHERE slug='restricted-items' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '배송 진행 절차', '한국 쇼핑몰 구매부터 라오스 수령까지', '1. 고객이 한국 상품 링크를 전달합니다. 2. KD Express가 구매 가능 여부와 비용을 확인합니다. 3. 고객은 BCEL 환율 기준으로 2시간 이내 결제합니다. 4. 구매확인서와 배송 일정을 안내합니다. 5. 한국에서 국제 배송을 진행합니다. 6. 라오스 도착 후 국내 배송사와 연결합니다.'
FROM site_sections WHERE slug='shipping-process' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '결제 환율 및 금융 안내', 'BCEL 기준 환율을 참고하고 매일 최신 환율을 확인합니다', 'PPT 예시 환율은 KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875입니다. 실제 결제 전에는 BCEL 앱/웹사이트 또는 KD Express 직원에게 최신 환율을 확인해야 합니다.'
FROM site_sections WHERE slug='exchange-rates' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '배송 소요 기간', '상품 종류와 입고 일정에 따라 달라집니다', '한국 국내 배송은 보통 2-3일이 소요됩니다. 주문 제작 또는 해외 수입 상품은 15-20일이 걸릴 수 있습니다. 수요일/목요일 오전까지 창고에 도착한 상품은 금요일/월요일 항공편으로 라오스에 이동하고 월요일/화요일 수령 및 국내 배송 연결이 진행됩니다.'
FROM site_sections WHERE slug='delivery-time' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '반품 및 환불 정책', '상품 검수가 필요하면 사전에 요청해야 합니다', '한국에서 도착한 상품은 기본적으로 원래 상태 그대로 배송됩니다. 검수가 필요한 경우 사전에 요청해야 하며, 검수 중 문제가 확인되면 반품/교환/취소가 가능할 수 있습니다. 라오스 도착 후 사전 검수 요청이 없었던 상품은 보상이나 환불이 어려울 수 있고, 처리 시작 후 10% 서비스 수수료는 환불되지 않습니다.'
FROM site_sections WHERE slug='refund-policy' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'ko', '회원번호 시스템', '물품 분류와 요청사항 기록을 위한 관리 번호', '개인별 회원번호 예시는 KDEX0018과 같습니다. 회원번호, 이름, 전화번호, 주소 정보는 상품 도착 시 물품을 분류하고 배송 안내 및 라오스 국내 배송을 연결하는 데 필요합니다.'
FROM site_sections WHERE slug='membership' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label)
SELECT id, 'ko', '상품 링크를 KD Express에 보내기', '직원이 확인 후 연락드립니다', '이름, 전화번호, 상품 URL, 색상/사이즈/수량 등 요청사항을 입력해 주세요.', '문의 보내기'
FROM site_sections WHERE slug='inquiry' AND NOT EXISTS (SELECT 1 FROM section_translations st WHERE st.section_id=site_sections.id AND st.locale='ko');

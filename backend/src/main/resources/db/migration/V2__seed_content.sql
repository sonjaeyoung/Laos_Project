INSERT INTO site_sections (slug, section_type, display_order, published) VALUES
('hero', 'HERO', 1, TRUE),
('shopping-sites', 'CARDS', 2, TRUE),
('how-to-order', 'STEPS', 3, TRUE),
('fees', 'RATES', 4, TRUE),
('restricted-items', 'GRID', 5, TRUE),
('shipping-process', 'TIMELINE', 6, TRUE),
('exchange-rates', 'TABLE', 7, TRUE),
('delivery-time', 'TIMELINE', 8, TRUE),
('refund-policy', 'POLICY', 9, TRUE),
('membership', 'TABLE', 10, TRUE),
('inquiry', 'FORM', 11, TRUE);

INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label, cta_href)
SELECT id, 'lo', 'ບໍລິການສັ່ງຊື້ ແລະ ຂົນສົ່ງສິນຄ້າ ເກົາຫຼີ - ລາວ', 'KD Express ບໍລິການສັ່ງຊື້ - ຂົນສົ່ງສິນຄ້າຢ່າງມືອາຊີບ', 'ຄູ່ມືການນຳໃຊ້ບໍລິການ KD Express ສຳລັບລູກຄ້າທີ່ຕ້ອງການຊື້ສິນຄ້າຈາກເວັບໄຊເກົາຫຼີ ແລະ ຈັດສົ່ງມາລາວ.', 'ສົ່ງລິ້ງສິນຄ້າ', '#inquiry'
FROM site_sections WHERE slug='hero';
INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label, cta_href)
SELECT id, 'en', 'Korea-to-Laos Shopping and Delivery Service', 'KD Express professional purchasing and delivery support', 'A practical guide for customers who want to buy products from Korean shopping websites and ship them safely to Laos through KD Express.', 'Send a product link', '#inquiry'
FROM site_sections WHERE slug='hero';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ເວັບໄຊສຳລັບສັ່ງຊື້ສິນຄ້າ', 'ເລືອກເວັບໄຊທີ່ສົນໃຈ ແລ້ວສົ່ງລິ້ງໃຫ້ພະນັກງານ', 'ສາມາດເຂົ້າໄປໃນເວັບໄຊເກົາຫຼີ ບັນທຶກສິນຄ້າທີ່ຕ້ອງການ ແລ້ວສົ່ງ URL ໃຫ້ KD Express ເພື່ອດຳເນີນການ.'
FROM site_sections WHERE slug='shopping-sites';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Korean shopping sites we support', 'Choose the item you want and send the link to our staff', 'Browse Korean shopping sites, save the product page you want, and send the URL to KD Express so our team can process the purchase.'
FROM site_sections WHERE slug='shopping-sites';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ວິທີການສັ່ງຊື້', 'ຂັ້ນຕອນສັ່ງຊື້ 3 ພາກ', '1. ໃຊ້ Translate ເພື່ອຊ່ວຍແປໜ້າເວັບ. 2. ເລືອກ Category ແລະ ເລືອກສິນຄ້າ. 3. ເລືອກສີ, ຂະໜາດ, ຈຳນວນ ແລະ ກວດລາຄາ. 4. ບັນທຶກ URL ແລະ ສົ່ງໃຫ້ KD Express. 5. ຢືນຢັນຂໍ້ມູນ ແລະ ຊຳລະເງິນຕາມທີ່ພະນັກງານແນະນຳ.'
FROM site_sections WHERE slug='how-to-order';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'How to order', 'Three simple parts from browsing to payment', '1. Use a translation tool to understand the Korean shopping page. 2. Open the category and choose the product. 3. Select color, size, quantity, and check the price. 4. Save the product URL and send it to KD Express. 5. Confirm product details and complete payment with staff guidance.'
FROM site_sections WHERE slug='how-to-order';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ຂໍ້ມູນລາຄາ ແລະ ຄ່າບໍລິການ', 'ຄ່າບໍລິການສັ່ງຊື້ ແລະ ຄ່າຂົນສົ່ງ = 10%', 'ຫາກຄ່າຂົນສົ່ງຕົວຈິງສູງກວ່າ 10% ຈະຄິດເພີ່ມ. ນ້ຳໜັກປະລິມາດ = ກວ້າງ x ຍາວ x ສູງ x 0.00022. ໃຊ້ນ້ຳໜັກທີ່ສູງກວ່າລະຫວ່າງນ້ຳໜັກຈິງ ແລະ ນ້ຳໜັກປະລິມາດ. ສິນຄ້າທົ່ວໄປ $12/kg, ສິນຄ້າພິເສດ $16/kg. ມູນຄ່າສິນຄ້າບໍ່ເກີນ $150 ຕໍ່ຄັ້ງ.'
FROM site_sections WHERE slug='fees';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Prices and service fees', 'Purchasing and delivery service fee = 10%', 'If the real shipping cost is higher than 10%, an additional fee may apply. Volumetric weight = width x length x height x 0.00022. Shipping uses the higher value between actual and volumetric weight. General goods are $12/kg and special goods are $16/kg. Product value should not exceed $150 per order.'
FROM site_sections WHERE slug='fees';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ສິນຄ້າອັນຕະລາຍ ຫ້າມຂົນສົ່ງທາງອາກາດ', 'ກວດສອບລາຍການກ່ອນສົ່ງຄຳຂໍ', 'ລະເບີດ, ອາຍແກັສ, ຂອງແຫຼວໄວໄຟ, ຂອງແຂງໄວໄຟ, ວັດຖຸອອກຊິໄດສ໌, ວັດຖຸເປັນພິດ/ຕິດເຊື້ອ, ວັດຖຸກຳມັນຕະລັງສີ, ວັດຖຸກັດກ່ອນ, ຖ່ານລິທຽມ, Power Bank, ນ້ຳກ້ອນແຫ້ງ ແລະ ບຸຫຼີ່ໄຟຟ້າ ແມ່ນອ້າງອີງຕາມກົດໝາຍ ICAO.'
FROM site_sections WHERE slug='restricted-items';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Dangerous goods prohibited for air transport', 'Check restricted items before submitting a request', 'Explosives, gases, flammable liquids, flammable solids, oxidizers, toxic or infectious materials, radioactive materials, corrosives, lithium batteries, power banks, dry ice, and electronic cigarettes are restricted under ICAO and aviation rules.'
FROM site_sections WHERE slug='restricted-items';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ຂະບວນການຂົນສົ່ງ', 'ຈາກການຊື້ໃນເກົາຫຼີ ຫາ ການຮັບເຄື່ອງໃນລາວ', '1. ຕິດຕໍ່ເວັບໄຊເກົາຫຼີ. 2. ບັນທຶກສິນຄ້າແລະແຈ້ງຄຳຂໍ. 3. KD Express ກວດສອບການຊື້. 4. ໂອນເງິນຕາມອັດຕາ BCEL ພາຍໃນ 2 ຊົ່ວໂມງ. 5. ຮັບໃບຢືນຢັນ ແລະ ຕາຕະລາງຈັດສົ່ງ. 6. ຂົນສົ່ງຈາກເກົາຫຼີ. 7. ຮັບເຄື່ອງຢູ່ລາວ ແລະ ສົ່ງຕໍ່ພາຍໃນ.'
FROM site_sections WHERE slug='shipping-process';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Shipping process', 'From Korean checkout to receiving goods in Laos', '1. Contact the Korean shopping website. 2. Save product details and submit your request. 3. KD Express checks availability. 4. Transfer payment using the BCEL exchange rate within 2 hours. 5. Receive purchase confirmation and schedule. 6. Ship internationally from Korea. 7. Receive in Laos and connect to domestic delivery.'
FROM site_sections WHERE slug='shipping-process';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ອັດຕາແລກປ່ຽນປະຈຳວັນ', 'ອີງຕາມ BCEL ແລະ ອັບເດດທຸກມື້', 'ຕົວຢ່າງ: KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875. ກະລຸນາກວດສອບອັດຕາລ່າສຸດຜ່ານ BCEL ຫຼື ສອບຖາມ KD Express.'
FROM site_sections WHERE slug='exchange-rates';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Daily exchange rate notice', 'Based on BCEL and updated every day', 'Example rates: KRW 14.16/14.44, USD 21,182/21,507, THB 682.96/690.77, EUR 25,368/25,875. Please check the latest BCEL rate or contact KD Express directly.'
FROM site_sections WHERE slug='exchange-rates';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ໄລຍະເວລາການຂົນສົ່ງ', 'ເວລາຂຶ້ນກັບປະເພດສິນຄ້າ', 'ການຈັດສົ່ງພາຍໃນເກົາຫຼີໃຊ້ເວລາ 2-3 ວັນ. ສິນຄ້າສັ່ງທຳພິເສດ ຫຼື ນຳເຂົ້າອາດໃຊ້ 15-20 ວັນ. ສິນຄ້າຮອດສາງພຸດ/ພະຫັດເຊົ້າ ຈະຂົນສົ່ງຖ້ຽວບິນສຸກ/ຈັນ ແລະ ຮັບເຄື່ອງຈັນ/ອັງຄານ.'
FROM site_sections WHERE slug='delivery-time';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Delivery time', 'Timing depends on the product type', 'Domestic delivery inside Korea usually takes 2-3 days. Made-to-order or imported products may take 15-20 days. Goods arriving at the warehouse by Wednesday/Thursday morning are typically flown Friday/Monday and received in Laos Monday/Tuesday.'
FROM site_sections WHERE slug='delivery-time';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ກົດລະບຽບການສົ່ງຄືນ ແລະ ຄືນເງິນ', 'ແຈ້ງລ່ວງໜ້າຖ້າຕ້ອງການກວດສອບສິນຄ້າ', 'ສິນຄ້າຈະຖືກຂົນສົ່ງຕໍ່ຕາມສະພາບເດີມ. ຖ້າຕ້ອງການກວດສອບ ກະລຸນາແຈ້ງລ່ວງໜ້າ. ຫາກພົບບັນຫາຈາກການກວດສອບ ສາມາດສົ່ງຄືນ/ປ່ຽນ/ຍົກເລີກໄດ້. ຫຼັງເຄື່ອງຮອດລາວແລ້ວ ຖ້າບໍ່ແຈ້ງກ່ອນ ອາດບໍ່ສາມາດຄືນເງິນໄດ້. ຄ່າບໍລິການ 10% ບໍ່ຄືນຖ້າຍົກເລີກຫຼັງດຳເນີນການ.'
FROM site_sections WHERE slug='refund-policy';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Return and refund policy', 'Tell us in advance if you want item inspection', 'Products are forwarded in their original condition. If you need inspection, notify staff in advance. If an issue is found during inspection, return, exchange, or cancellation may be possible. After goods arrive in Laos without prior inspection request, compensation or refund may not be available. The 10% service fee is non-refundable after processing begins.'
FROM site_sections WHERE slug='refund-policy';

INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'lo', 'ລະບົບເລກສະມາຊິກ', 'ໃຊ້ເພື່ອແຍກເຄື່ອງ ແລະ ບັນທຶກຄຳຮ້ອງຂໍ', 'ລູກຄ້າສາມາດລົງທະບຽນສະມາຊິກ ຫຼື ຮັບເລກສະມາຊິກເຊັ່ນ KDEX0018. ເລກສະມາຊິກ, ຊື່, ເບີໂທ ແລະ ທີ່ຢູ່ ຊ່ວຍໃຫ້ KD Express ແຍກເຄື່ອງ ແຈ້ງການຈັດສົ່ງ ແລະ ສົ່ງຕໍ່ພາຍໃນປະເທດ.'
FROM site_sections WHERE slug='membership';
INSERT INTO section_translations (section_id, locale, title, subtitle, body)
SELECT id, 'en', 'Membership number system', 'Used for sorting parcels and recording special requests', 'Customers can register individually or receive a member number such as KDEX0018. Member number, name, phone, and address help KD Express sort arrivals, notify delivery status, and arrange domestic delivery in Laos.'
FROM site_sections WHERE slug='membership';

INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label)
SELECT id, 'lo', 'ສົ່ງລິ້ງສິນຄ້າໃຫ້ KD Express', 'ພະນັກງານຈະກວດສອບ ແລະ ຕິດຕໍ່ກັບທ່ານ', 'ກະລຸນາໃສ່ຊື່, ເບີໂທ, URL ສິນຄ້າ ແລະ ຂໍ້ມູນເພີ່ມເຕີມ.', 'ສົ່ງຄຳຂໍ'
FROM site_sections WHERE slug='inquiry';
INSERT INTO section_translations (section_id, locale, title, subtitle, body, cta_label)
SELECT id, 'en', 'Send your product link to KD Express', 'Our staff will check it and contact you', 'Enter your name, phone number, product URL, and any notes such as color, size, or quantity.', 'Submit request'
FROM site_sections WHERE slug='inquiry';

INSERT INTO shopping_sites (name, url, display_order) VALUES
('Gmarket', 'https://www.gmarket.co.kr', 1),
('Coupang', 'https://www.coupang.com', 2),
('Auction', 'https://www.auction.co.kr', 3),
('Naver Shopping', 'https://shopping.naver.com', 4),
('Musinsa', 'https://www.musinsa.com', 5),
('11st', 'https://www.11st.co.kr', 6),
('SSG.COM', 'https://www.ssg.com', 7);

INSERT INTO rates (service_percent, general_rate_usd, special_rate_usd, max_order_usd, volumetric_factor, updated_note_lo, updated_note_en)
VALUES (10.00, 12.00, 16.00, 150.00, 0.00022,
'ຄ່າບໍລິການສັ່ງຊື້ຖືກລວມຢູ່ໃນຄ່າຂົນສົ່ງແລ້ວ. ກະລຸນາໂອນເງິນພາຍໃນ 2 ຊົ່ວໂມງ.',
'The purchase service fee is included in the shipping fee. Please transfer payment within 2 hours after confirmation.');

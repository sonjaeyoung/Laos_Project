UPDATE section_translations
SET title = 'ລະບົບເລກສະມາຊິກ',
    subtitle = 'ລົງທະບຽນສະມາຊິກລາຍບຸກຄົນ ຫຼື ຮັບເລກສະມາຊິກ. ຕົວຢ່າງ: KDEX0018',
    body = 'ເລກສະມາຊິກໃຊ້ບັນທຶກຄຳຮ້ອງຂໍພິເສດ ຫຼື ລາຍລະອຽດເພີ່ມເຕີມຕອນສັ່ງຊື້. ຊື່ໃຊ້ແຍກເຄື່ອງເມື່ອສິນຄ້າຮອດ. ເບີໂທໃຊ້ແຈ້ງການຈັດສົ່ງ ແລະ ການຮອດ. ທີ່ຢູ່ຈຳເປັນເມື່ອຕ້ອງການຈັດສົ່ງພາຍໃນປະເທດ.'
WHERE locale = 'lo' AND section_id = (SELECT id FROM site_sections WHERE slug = 'membership');

UPDATE section_translations
SET title = 'Membership number system',
    subtitle = 'Register individually or receive a member number. Example: KDEX0018',
    body = 'The member number records a special request or extra order details before delivery. The name separates parcels on arrival. The phone number is used for delivery and arrival notices. The address is required for domestic delivery in Laos.'
WHERE locale = 'en' AND section_id = (SELECT id FROM site_sections WHERE slug = 'membership');

UPDATE section_translations
SET title = '회원번호 시스템',
    subtitle = '개인 회원을 등록하거나 회원번호를 발급받습니다. 예시: KDEX0018',
    body = '회원번호는 주문 시 특별 요청과 추가 내용을 기록하고 배송을 진행할 때 사용합니다. 이름은 상품 도착 시 물건을 구분하는 데 필요하고, 전화번호는 배송·도착 안내에 사용합니다. 주소는 라오스 국내 배송이 필요할 때 필요합니다.'
WHERE locale = 'ko' AND section_id = (SELECT id FROM site_sections WHERE slug = 'membership');

UPDATE section_translations
SET title = 'ຂະບວນການຂົນສົ່ງ',
    subtitle = 'ຈາກການສັ່ງຊື້ໃນເກົາຫຼີ ຫາ ການຮັບເຄື່ອງ ແລະ ຈັດສົ່ງພາຍໃນລາວ',
    body = '1. ຕິດຕໍ່ເວັບໄຊເກົາຫຼີ. 2. ບັນທຶກສິນຄ້າ ແລະ ແຈ້ງຄຳຂໍ. 3. ກວດສອບວ່າສາມາດຊື້ໄດ້ແລ້ວສັ່ງຊື້. 4. ໂອນເງິນຕາມອັດຕາ BCEL ພາຍໃນ 2 ຊົ່ວໂມງ. 5. ຮັບໃບຢືນຢັນການຊື້ ແລະ ກຳນົດຈັດສົ່ງ. 6. ຂົນສົ່ງທາງໄປສະນີສາກົນຈາກເກົາຫຼີ. 7. ຮັບເຄື່ອງທີ່ລາວ ແລະ ເຊື່ອມຕໍ່ຂົນສົ່ງພາຍໃນ. ຄ່າຂົນສົ່ງພາຍໃນຈ່າຍປາຍທາງ.'
WHERE locale = 'lo' AND section_id = (SELECT id FROM site_sections WHERE slug = 'shipping-process');

UPDATE section_translations
SET title = 'Shipping process',
    subtitle = 'From the Korean order to receiving and domestic delivery in Laos',
    body = '1. Find the product on a Korean site. 2. Save it and submit the request. 3. Check availability and place the order. 4. Transfer payment at the BCEL rate within 2 hours. 5. Receive the purchase confirmation and schedule. 6. Ship from Korea by international post. 7. Receive in Laos and connect domestic delivery, paid on arrival.'
WHERE locale = 'en' AND section_id = (SELECT id FROM site_sections WHERE slug = 'shipping-process');

UPDATE section_translations
SET title = '배송 진행 절차',
    subtitle = '한국 쇼핑몰 구매부터 라오스 수령과 국내 배송 연결까지',
    body = '1. 한국 쇼핑몰에서 원하는 상품을 확인합니다. 2. 주문할 상품을 저장하고 주문 요청을 전달합니다. 3. 구매 가능 여부를 확인한 뒤 주문합니다. 4. 주문 확인 후 BCEL 환율로 2시간 안에 입금합니다. 5. 구매확인서와 배송 일정을 전달받습니다. 6. 한국에서 국제우편으로 발송합니다. 7. 라오스에서 수령하고 국내 배송사와 연결합니다. 국내 배송비는 도착지에서 결제합니다.'
WHERE locale = 'ko' AND section_id = (SELECT id FROM site_sections WHERE slug = 'shipping-process');

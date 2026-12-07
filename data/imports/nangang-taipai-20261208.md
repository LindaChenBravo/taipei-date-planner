# 台北玩樂地圖更新｜2026-12-08

- 圖片共160筆提及：白底32、黑底128。
- 新增84家、補強既有13家；既有保留39筆、別稱／重複合併3筆、未收錄21筆。
- 地點總數：1,334 → 1,418；既有地點零刪除，原介紹全文保留。
- 新卡介紹均不超過50字；舊介紹超過50字不裁短。
- 快取版本：`nangang-taipai-20261208`。

## 分類與查證說明

白底以南港美食清單處理；春來蚵仔麵線、劉家麵線依實際地址保留信義、汐止行政區，避免錯標位置。黑底已處理店家加入台派；無法確認者列未收錄。

營業狀態依官網、官方社群、訂餐／店家頁及食記交叉查核，不等於電話或現場查訪。未將沒有資料視為歇業。台派標籤依使用者提供名單分類，保留來源註記。

二花早餐店缺可靠座標，未採用街段插值；泉源咖啡與OA改採店家頁結構化座標。鴨香飽3號／5號地址差異保留既有資料，列待確認。

無招牌麵攤與Omakase無菜單麵攤為同店；圖片的好人好事／七二劇場，地址對應既有好人好室x七二聚場，均避免重複新增。

## 回溯版本

- 更新前：[e2f153d](https://github.com/LindaChenBravo/taipei-date-planner/commit/e2f153d186d564a8049038fcaaf426fde211e5ff)。
- 備份分支：[backup/before-nangang-taipai-20261208](https://github.com/LindaChenBravo/taipei-date-planner/tree/backup/before-nangang-taipai-20261208)。
- [逐筆查核JSON](nangang-taipai-20261208.json)、[圖片完整名單](source-list-20261208.json)。

## 驗證範圍

專案原檢查器仍要求已在2026-11-05停用的hours欄位，並拒絕四筆既有夜市分類。這些歷史問題未透過補回hours或刪除既有地點規避；本次另以匯入檢查驗證新增資料、所有原資料保留、去重、標籤、來源與版本。

## 新增

| 店家 | 區域／原因 | 特色／來源 |
| --- | --- | --- |
| 南港傳統大腸圈 | 南港 | 大腸圈搭粗米粉湯與黑白切，主打傳統古早味小吃。 [來源](https://ifoodie.tw/restaurant/61147e15a627283f8183580b) |
| 老眷村煎餅 | 南港 | 老麵餅皮現包現煎，可選蘿蔔絲、韭菜、高麗菜或紅豆餡。 [來源](https://ifoodie.tw/restaurant/571a68ab2756dd504a104283-%E8%80%81%E7%9C%B7%E6%9D%91%E7%85%8E%E9%A4%85) |
| 欣丼食堂 | 南港 | 以炒飯為主的食堂，曾獲電視節目介紹。 [來源](https://www.youtube.com/watch?v=GPcLBBishOA) |
| 紳士漢堡 Gentlemen's Burger Club | 南港 | 美式漢堡專門店，提供漢堡與外帶餐點。 [來源](https://guava.failover.uber.com/tw-en/store/%E7%B4%B3%E5%A3%AB%E6%BC%A2%E5%A0%A1%E4%B8%A8%E5%8D%97%E6%B8%AF%E5%BF%85%E5%90%83%E7%9A%84%E7%BE%8E%E5%BC%8F%E6%BC%A2%E5%A0%A1/FHrRyx-HU6iDfSlQ3_Wiug?diningMode=DELIVERY&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMkRpc3RyaXRvJTIwTW9yJUMzJUExbiUyMiUyQyUyMnJlZmVyZW5jZSUyMiUzQSUyMkNoSUpZVTZtWTZLbmlZVVI4OW45VUlGRDYtbyUyMiUyQyUyMnJlZmVyZW5jZVR5cGUlMjIlM0ElMjJnb29nbGVfcGxhY2VzJTIyJTJDJTIybGF0aXR1ZGUlMjIlM0ExNC41MDMwNzc5JTJDJTIybG9uZ2l0dWRlJTIyJTNBLTkwLjU0MjYzMjglN0Q%3D) |
| 闞記涼麵 | 南港 | 麻醬涼麵可搭小腸豬血湯、綜合羹，另有滷肉飯與黑白切。 [來源](https://ifoodie.tw/restaurant/57570e992756dd0894fa07f3-%E9%97%9E%E8%A8%98%E6%B6%BC%E9%BA%B5) |
| 阿來甜不辣 | 南港 | 甜不辣搭蘿蔔與特製醬，也可加冬粉，另有炸餛飩。 [來源](https://ifoodie.tw/restaurant/559dd253c03a103ee86caf97-%E9%98%BF%E4%BE%86%E7%94%9C%E4%B8%8D%E8%BE%A3) |
| 永吉涼麵 | 南港 | 涼麵可選原味、肉燥或榨菜肉絲，搭味噌綜合湯。 [來源](https://ifoodie.tw/restaurant/559db50dc03a103ee86c9dd8-%E6%B0%B8%E5%90%89%E6%B6%BC%E9%BA%B5) |
| 珍好鍋貼 | 南港 | 現煎鍋貼配酸辣湯或魚丸湯，玉成街的鍋貼老店。 [來源](https://ifoodie.tw/restaurant/5bd1276a2261396c5d2bad39) |
| 食讚牛肉麵 | 南港 | 巷內牛肉麵店，也有水餃、餛飩湯與滷味小菜。 [來源](https://www.bizlion.com.tw/bizlion/Store/Detail?storeId=6024) |
| 給冷鴿手作甜點 | 南港 | 巷弄手作甜點店，可選檸檬塔、抹茶乳酪與提拉米蘇。 [來源](https://ifoodie.tw/restaurant/5ae0c4002756dd33f62951e4-%E7%B5%A6%E5%86%B7%E9%B4%BF%E6%89%8B%E4%BD%9C%E7%94%9C%E9%BB%9E) |
| 陶膳日本料理 | 南港 | 園區街的日本料理店，無菜單料理採預約制，板前座位有限。 [來源](https://sites.google.com/view/taoshan/) |
| 卵食力手工蛋餅專賣店 | 南港 | 手工蛋餅皮包高麗菜與冬粉，可加豬排、起司或火腿。 [來源](https://footinder.com.tw/%E5%8F%B0%E5%8C%97%E5%B8%82%E5%8D%97%E6%B8%AF%E5%8D%80/48055/) |
| 劉家麵線（橫科市場） | 汐止 | 橫科市場巷內的早市麵線攤，賣完提早收攤。 [來源](https://achu.tw/lius-vermicelli/) |
| 無名牛排（南港展覽館） | 南港 | 提供牛排、櫻桃鴨胸與雞腿排，排餐可搭牛肉湯。 [來源](https://ifoodie.tw/restaurant/5c8875f6f5246842e944e437-%E7%84%A1%E5%90%8D%E7%89%9B%E6%8E%92) |
| 轉角小市場 | 北投 | 新北投站附近的餐館；餐點與當日供應請向店家確認。 [來源](https://footinder.com.tw/%E5%8F%B0%E5%8C%97%E5%B8%82%E5%8C%97%E6%8A%95%E5%8D%80/7328/) |
| 張媽媽素食 | 北投 | 已從中正街遷到育仁路，供應素食早午晚餐。 [來源](https://yiai.merit-times.com/lifestyle/restaurants/959) |
| 泉源咖啡煎焙所 | 北投 | 自家煎焙咖啡店，提供單品手沖及咖啡豆。 [來源](https://www.ubereats.com/tw/store/%E6%B3%89%E6%BA%90%E5%92%96%E5%95%A1%E7%85%8E%E7%84%99%E6%89%80/AcRltVqyWBeVC4xUaHjSaQ) |
| 金李朴韓國小館 | 北投／關渡 | 關渡韓式小館，提供石鍋拌飯、海鮮煎餅與銅板烤肉。 [來源](https://www.ubereats.com/tw/store/%E9%87%91%E6%9D%8E%E6%9C%B4%E9%9F%93%E5%9C%8B%E5%B0%8F%E9%A4%A8/PxY2CFEaSz6VHOZ6aYB1QA) |
| 阿村雞商行 | 北投 | 清江路的雞肉零售店，提供禽肉選購。 [來源](https://tw-company.info/business/00627400) |
| 蒙滷食堂（關渡店） | 北投／關渡 | 關渡站附近的台式餐館，供應中式合菜與鍋物。 [來源](https://ifoodie.tw/restaurant/6201ddbc873d790b45dbefee-%E8%92%99%E6%BB%B7%E9%A3%9F%E5%A0%82) |
| DOORS 門片咖啡 | 天母 | 咖啡搭早午餐與荷蘭小鬆餅，也有生酮餐點及甜點。 [來源](https://ifoodie.tw/restaurant/559d7533c03a103ee86c7a78-DOORS-Coffee-%E9%96%80%E7%89%87%E5%92%96%E5%95%A1) |
| 醬子義大利麵（士林店） | 士林 | 士林夜市巷內的義大利麵店，提供多種醬汁與配料選擇。 [來源](https://www.foodpanda.com.tw/chain/cm2zn/jiang-zi-yi-da-li-mian) |
| MoreCafe 摸咖啡 | 士林 | 文林路巷弄咖啡館，空間寬敞，可帶寵物同行。 [來源](https://www.woowa.tw/restaurant/7202) |
| Café 43（士東市場） | 天母 | 士東市場43號攤，供應自家調配義式綜合豆與單品手沖咖啡。 [來源](https://www.shi-dong.com.tw/_tw/Data-in.php?id=221) |
| 老街切仔麵 | 士林 | 芝山站附近的切仔麵老店，乾粿仔條可搭炸豆腐與炸燒肉。 [來源](https://ifoodie.tw/restaurant/559d5bacc03a103ee86c68ee) |
| 青三代（內湖外帶店） | 內湖 | 承襲青菜園的白斬雞與雞湯料理，以外帶及冷凍宅配為主。 [來源](https://www.cing-san-dai.com/paper/contact_index.php) |
| 八九十手作 | 內湖／東湖 | 葫洲站周邊的手作咖啡甜點店，也提供禮盒。 [來源](https://team-taiwan.app/stores/%E5%8F%B0%E5%8C%97%E5%B8%82/%E5%88%86%E9%A1%9E/%E5%92%96%E5%95%A1%E5%BA%97/) |
| 家辣麻辣鴨血（東湖店） | 內湖／東湖 | 東湖巷內的麻辣鴨血店，提供鴨血與麻辣小吃外帶。 [來源](https://www.ubereats.com/tw/store/%E5%AE%B6%E8%BE%A3%E9%BA%BB%E8%BE%A3%E9%B4%A8%E8%A1%80-%E6%9D%B1%E6%B9%96%E5%BA%97/ATm1S5qXVHOwFYbMEKzoXA) |
| Tierra Casa Restaurant | 內湖 | 選用台灣在地食材製作創意西餐，提供義法風味料理。 [來源](https://friendlystore.taipei/store/tw/pg1/3/company/8365) |
| Shu Café 自家烘焙咖啡館 | 內湖 | 文德站附近的自家烘焙咖啡館，可搭鮭魚菠菜鹹派。 [來源](https://ifoodie.tw/post/6a28fef7eb74c42e7d8e7697) |
| CUP 咖啡 | 松山 | 南京東路上的咖啡小店，黑板提供當日飲品與手作甜點。 [來源](https://kakapengpeng.com/cafe/ff273ade-5cf1-41f3-943c-8679ef1de8b8) |
| 茶焰 | 松山 | 八德路巷內的手搖飲店，提供茶飲外帶。 [來源](https://www.iyp.com.tw/tax/62124358) |
| À mon chouchou 巧巧帶著走 | 松山 | 法式外帶熟食小店，可選燉牛肉與鹹派；內用座位少。 [來源](https://ifoodie.tw/restaurant/55a66174c03a104df53c9e51--mon-chouchou-%E5%B7%A7%E5%B7%A7%E5%B8%B6%E8%91%97%E8%B5%B0) |
| 美好文具室 | 松山 | 販售手帳、紙膠帶與文具選物，適合挑選拼貼與書寫用品。 [來源](https://www.lovelyroom.tw/pages/about) |
| 阿草赤肉羹 | 松山 | 薄粉手工赤肉羹搭柴魚蛋花湯底，可配滷肉飯或炒米粉。 [來源](https://ifoodie.tw/restaurant/559d9400c03a103ee86c8c5e) |
| 鴻金寶臭豆腐（台北總店） | 松山 | 民生社區臭豆腐小店，供應臭豆腐與綠豆湯。 [來源](https://ifoodie.tw/restaurant/6899f910eb74c43790f30326-%E9%B4%BB%E9%87%91%E5%AF%B6%E8%87%AD%E8%B1%86%E8%85%90%E7%BE%8E%E9%A3%9F-%E5%8F%B0%E5%8C%97%E7%B8%BD%E5%BA%97) |
| 阿成鵝肉專賣店 | 松山 | 民生社區鵝肉老店，可點鵝肉切盤、鵝油飯與鵝湯米粉。 [來源](https://ifoodie.tw/restaurant/559da2f0c03a103ee86c934b) |
| 富陽徐家傳統豆花 | 信義 | 以非基改黃豆製作鹽滷豆花，可搭花生、紅豆或綠豆。 [來源](https://boss.5168.mx/listing/%E5%AF%8C%E9%99%BD%E5%BE%90%E5%AE%B6%E5%82%B3%E7%B5%B1%E8%B1%86%E8%8A%B1/) |
| 本然生活 Nisarga Cafe | 信義 | 住宅巷內老宅庭院咖啡館，提供咖啡與手作甜點；請輕聲交談。 [來源](https://taipeiwalker.walkerland.com.tw/articles/view/1831) |
| 嬉皮麵包 | 中山／赤峰街 | 純素烘焙麵包店，提供無蛋奶麵包及甜點，品項依當日供應。 [來源](https://www.1111.com.tw/corp/73132699) |
| 麗芳老樓 | 中山／晴光 | 復古老宅餐酒館，供應龍蝦湯海鮮燉飯、手工麵與提拉米蘇。 [來源](https://ifoodie.tw/restaurant/5cc15cdaf524681d242eb3bf-%E9%BA%97%E8%8A%B3%E8%80%81%E6%A8%93) |
| ハハ珈琲店 haha cafe | 中山／晴光 | 晴光商圈咖啡館，大片落地窗與長桌座位，可帶電腦工作。 [來源](https://catcha-cafes.com/place/haha-cafe/) |
| 德惠珍味雞 | 中山／晴光 | 德惠街巷內的滷雞老店，雞肉可搭店家滷汁冷藏入味。 [來源](https://ifoodie.tw/restaurant/55a6061bc03a102ec1415fcf-%E5%BE%B7%E6%83%A0%E7%8F%8D%E5%91%B3%E9%9B%9E) |
| Good Chill hair salon | 中山／赤峰街 | 中山站附近的髮廊，主打韓系燙髮與層次造型，建議先預約。 [來源](https://www.salons10.org/TW/Zhongshan-District/104100228959480/Good-Chill-hair-salon) |
| 二會咖啡廳 Gojiby | 中山／京站 | 藏在二樓老宅的咖啡館，可搭焦糖布丁與巴斯克起司蛋糕。 [來源](https://app.koziapp.co/cafes/taipei-gojiby) |
| 佳佳牛排館 | 大直／內湖 | 大直的平價排餐館，沙拉吧另有鹹粥與炒飯。 [來源](https://footinder.com.tw/%E5%8F%B0%E5%8C%97%E5%B8%82%E4%B8%AD%E5%B1%B1%E5%8D%80/42423/) |
| 吉時美髮沙龍 GoodTime Salon | 南京復興 | 復興南路巷內的髮廊，提供剪染燙與造型服務，建議先預約。 [來源](https://track-taiwan.tw/salon/) |
| 無花果珈琲 ichijiku cafe & living | 大稻埕 | 大稻埕的日系咖啡館，供應手沖與甜點，店內禁帶外食。 [來源](https://travel.yam.com/place/21008) |
| 萬福號 | 大橋頭／大同 | 圓環附近的傳統小吃老店，招牌是刈包與潤餅。 [來源](https://www.fonfood.com/store/1969902) |
| 赤埕（迪化街概念店） | 大稻埕 | 老宅裡的養生湯品餐館，也提供預約制私廚台菜。 [來源](https://itwmap.com/food/13113) |
| 笑貓咖哩（承德店） | 大橋頭／大同 | 自炒香料與蔬菜熬煮咖哩，可選唐揚雞咖哩，飯後搭貓咪布丁。 [來源](https://ifoodie.tw/restaurant/66e58d77927f802229c5e403) |
| 吃咖 Chikafe | 大橋頭／大同 | 手作起司蛋糕搭咖啡，可事先預留季節甜點，寵物友善。 [來源](https://www.findglocal.com/TW/Taipei/100330542435892/%E5%90%83%E5%92%96) |
| 瑞益手藝（台北店） | 大橋頭／大同 | 販售毛線、串珠、拼豆與手工藝材料，也有手作教學。 [來源](https://biz.ipickup.com.tw/bizlion/Store/Detail?storeId=10664) |
| 物豐餐飲專業 | 大稻埕 | 迪化街的餐飲食材行，提供香料、調味料與專業餐飲用品。 [來源](https://www.wnlfood.com.tw/page/4-about) |
| 極度剪髮 SAM Supercut | 大橋頭／大同 | 赤峰街的剪髮工作室，造訪前建議先詢問預約方式。 [來源](https://www-ws.gov.taipei/001/Upload/409/relfile/10162/9373024/962c5368-8570-487c-b0de-10b923405047.pdf#page=2) |
| 蘭鄉排骨飯 | 善導寺 | 善導寺附近的便當店，炸排骨飯搭每日配菜。 [來源](https://tripo.wingzero.tw/zh-TW/article/212) |
| 這島 深夜咖啡甜點 | 中正 | 中正紀念堂附近的咖啡甜點店，適合晚間喝咖啡與吃甜點。 [來源](https://kyliechen.tw/%E3%80%8C%E6%8D%B7%E9%81%8B%EF%BC%9A%E4%B8%AD%E6%AD%A3%E7%B4%80%E5%BF%B5%E5%A0%82%E7%AB%99%E3%80%8D%E9%80%99%E5%B3%B6-%E6%B7%B1%E5%A4%9C%E5%92%96%E5%95%A1%E7%94%9C%E9%BB%9E%E5%BA%97/) |
| 喫茶銀河 Kissa Ginga | 中正 | 巷內的日式復古咖啡館，暖黃燈光與老物件營造喫茶店氣氛。 [來源](https://www.mirrormedia.mg/story/20240215food001) |
| 尖蚪咖啡 | 公館 | 寶藏巖聚落內的咖啡空間，可點貓飯、烤飯糰與宇治檸檬冰茶。 [來源](https://ifoodie.tw/restaurant/559d1177c03a103ee86c39d1) |
| 奧創髮型印象店 | 公館 | 公館商圈的髮廊，提供剪髮、染燙與頭皮保養服務。 [來源](https://team-taiwan.app/stores/%E5%8F%B0%E5%8C%97%E5%B8%82/%E4%B8%AD%E6%AD%A3%E5%8D%80/%E5%88%86%E9%A1%9E/%E7%BE%8E%E5%AE%B9%E7%BE%8E%E9%AB%AE%E7%BE%8E%E7%94%B2/) |
| Tsubi Coffee 厝邊咖啡 | 萬華 | 萬華巷內的咖啡館，提供手作蛋糕、布丁與薄餅。 [來源](https://ifoodie.tw/restaurant/5ce0150f2756dd72be0d8d38-Tsubi-Coffee) |
| 骨力牛食堂（艋舺店） | 萬華 | 以現沖鮮牛肉湯與鮮牛肉泡飯為主，也有麵飯與個人鍋物。 [來源](https://footinder.com.tw/%E5%8F%B0%E5%8C%97%E5%B8%82%E8%90%AC%E8%8F%AF%E5%8D%80/29613/) |
| 家香味食堂 | 萬華 | 滷肉飯搭土魠魚羹、紅糟肉與滷味小菜，部分創意飯款限量供應。 [來源](https://ifoodie.tw/restaurant/59b69a5923679c341a58ee86) |
| 涼粉伯 | 萬華 | 手工地瓜涼粉搭麵茶粉，販售古早味甜點，售完提早收攤。 [來源](https://ifoodie.tw/restaurant/5953f1042756dd4ec6f450ff) |
| 春桃手作厚工甜品 | 萬華 | 手作粉粿與麻糬甜品店，每日製作，售完為止。 [來源](https://supertaste.tvbs.com.tw/infocard/27118) |
| 章魚雞蛋糕 | 萬華 | 現點現烤章魚造型雞蛋糕，可選卡士達、巧克力或海苔肉鬆。 [來源](https://www.gomaji.com/store/190107/pid/319372) |
| hytta kaffe 咖啡 | 科技大樓／大安 | 手沖咖啡搭自製司康；店主不定期回挪威，出發前先查公告。 [來源](https://wanderlog.com/place/details/13631904/hytta-kaffe-%E5%92%96%E5%95%A1%E4%B8%8D%E5%AE%9A%E6%9C%9F%E9%96%89%E5%BA%97%E5%9B%9E%E6%8C%AA%E5%A8%81%E8%AB%8B%E7%9C%8Binstagram%E5%85%AC%E5%91%8A%E6%88%96%E9%9B%BB%E8%A9%B1%E6%9F%A5%E8%A9%A2) |
| 日常生活 A Day Cafe | 東區／大安 | 住宅巷內的簡約咖啡廳，可搭磅蛋糕、鹹派與黑糖奶茶。 [來源](https://ifoodie.tw/restaurant/559db2c1c03a103ee86c9ce4-%E6%97%A5%E5%B8%B8%E7%94%9F%E6%B4%BB-a-day) |
| OA STUDIO & CAFE | 台電大樓 | 台大周邊的咖啡甜點空間，提供內用與外帶。 [來源](https://kakapengpeng.com/cafe/a999e4b4-4b66-4f5a-93c0-660b8ad3afe2) |
| 烘豆河狸 Beaver Roastery | 台電大樓 | 自家烘焙咖啡店，販售不同焙度的精品咖啡豆，也可代磨。 [來源](https://beaverroastery.com/) |
| Ice Gyaru 霜淇淋專門店 | 台電大樓 | 燕麥奶霜淇淋與沖繩飯糰專門店，口味不定期更換。 [來源](https://ifoodie.tw/restaurant/6314eaac7cc7fc4fb5030314-Ice-Gyaru-%E9%9C%9C%E6%B7%87%E6%B7%8B%E5%B0%88%E9%96%80%E5%BA%97) |
| 貳月咖啡 | 永康街／東門 | 青田街的簡約咖啡館，可搭鹹派、雞蛋沙拉小貳堡與司康。 [來源](https://ifoodie.tw/restaurant/559d2a79c03a103ee86c48d4-%E8%B2%B3%E6%9C%88%E5%92%96%E5%95%A1) |
| 國王の大肉排 | 信義安和 | 提供肉排、義大利麵與燉飯，通化街上的平價餐館。 [來源](https://grace-520.com/thekinghugeporkchops/) |
| 熊鶴麻糬村（師大門市） | 台電大樓 | 師大商圈的麻糬與大福專門店，供應多種口味外帶點心。 [來源](https://www.ubereats.com/tw/store/%E7%86%8A%E9%B6%B4%E9%BA%BB%E7%B3%AC%E6%9D%91-%E5%B8%AB%E5%A4%A7%E9%96%80%E5%B8%82/_SZVRaO6WK2GZa_C-b2yfg?pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMlRhbWFnYXdhJTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSngtZzlyeFgwR0dBUi1wRlVKNmQtWnZZJTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQTM1LjYxMjUzMzIlMkMlMjJsb25naXR1ZGUlMjIlM0ExMzkuNjI2MDgzJTdE) |
| 柒食貳 | 台電大樓 | 溫州街的餐飲小店，提供茶飲、輕食與午晚餐。 [來源](https://www.chickpt.com.tw/company/Ma60dbnlR17A) |
| 泰順食堂 | 台電大樓 | 師大商圈的日式食堂，提供午晚餐。 [來源](https://ifoodie.tw/restaurant/6ad17c82644d5a2fdc5cc343) |
| 木日山咖啡 | 文山 | 興隆路住宅巷內的咖啡小店，營業安排以店家公告為準。 [來源](https://www.findglocal.com/TW/Taipei/108153981071837/木日山) |
| 生活在他方（夜貓店） | 文山 | 貓空的繪本咖啡館，供應甜點與麵食，室內外座位可看山景。 [來源](https://supertaste.tvbs.com.tw/infocard/31706) |
| 如意甜品 | 文山 | 景美夜市甜品店，供應冰品與手工配料，鄰近雙管四神湯。 [來源](https://iriseating.com/luyisweet/) |
| 21號萬隆漫畫店 | 文山 | 萬隆站附近的漫畫租書店，提供紙本漫畫租閱。 [來源](https://team-taiwan.app/store/21%E8%99%9F%E8%90%AC%E9%9A%86%E6%BC%AB%E7%95%AB%E5%BA%97-1851/) |
| 河童家 かっぱや | 文山 | 河童主題咖啡廳，供應季節戚風蛋糕、焦糖布丁與咖哩飯。 [來源](https://ifoodie.tw/restaurant/64537a7201ba334df9b2557b-%E6%B2%B3%E7%AB%A5%E5%AE%B6-) |
| 帝騰鞋店 | 文山 | 景美商圈鞋品店，提供門市鞋款選購。 [來源](https://www.twinfoo.com/post/42339.html) |
| 九月茶餐廳 | 大橋頭／大同 | 港式茶餐廳，可點滑蛋叉燒飯、星洲炒米粉與港式奶茶。 [來源](https://news.ustv.com.tw/food/shop/11602) |
| Sconeholic 司康中毒 | 大橋頭／大同 | 老宅司康店，可試原味搭凝脂奶油果醬，口味隨季節調整。 [來源](https://www.ptt.cc/bbs/Food/M.1781445849.A.207.html) |

## 已經有，只補強

| 店家 | 區域／原因 | 特色／來源 |
| --- | --- | --- |
| 木西製甜所 Moosi | 南港 |  [來源](https://localtaiwan.net/business/mu-xi-zhi-tian-suo-moosi-dou-hua-tian-tang-cuo-bing-nangang-taipei) |
| 兩點車輪餅 | 內湖 |  [來源](https://ifoodie.tw/restaurant/5ebea5952756dd5ff46ad913-%E5%85%A9%E9%BB%9E-%E6%89%8B%E4%BD%9C%E8%8C%B6%E9%A3%B2-%E8%BB%8A%E8%BC%AA%E9%A4%85-) |
| Hui Fu Teas 薈福村茶 | 南港 |  [來源](https://www.walkerland.com.tw/subject/view/420759) |
| Woolloomooloo | 信義 |  [來源](https://ifoodie.tw/restaurant/559d1878c03a103ee86c3d9e) |
| 旅徒咖啡 | 中山／松江南京 |  [來源](https://ifoodie.tw/restaurant/5b165df2226139767ddc9f4a-%E6%97%85%E5%BE%92%E5%92%96%E5%95%A1) |
| 黑露咖啡館 OLO Coffee Roasters | 中山／赤峰街 |  [來源](https://ifoodie.tw/restaurant/57cf05af2756dd05d485a990-%E9%BB%91%E9%9C%B2%E5%92%96%E5%95%A1%E9%A4%A8-OLO-Coffee-Roa) |
| 阿川蚵仔麵線 | 大稻埕 |  [來源](https://ifoodie.tw/restaurant/559d1dadc03a103ee86c40b5) |
| 左轉有書 | 華山／忠孝新生 |  [來源](https://readingpass.openbook.org.tw/node/66163) |
| 豬跳舞小餐館 | 東區／大安 |  [來源](https://rankedfood.com/restaurant/豬跳舞小餐館/) |
| Boven 雜誌圖書館 | 東區／大安 |  [來源](https://portaly.cc/boven) |
| 古早茶坊 | 台電大樓 |  [來源](https://funpass.travel.taipei/store/info/5Vj2) |
| Book Bar | 文山 |  [來源](https://www.queermargins.tw/event-minimizing-marriage) |
| 阿枝米粉湯 | 文山 |  [來源](https://ifoodie.tw/restaurant/5a301a722756dd68d8793267-%E9%98%BF%E6%9E%9D%E7%B1%B3%E7%B2%89%E6%B9%AF) |

## 已經有，原資料保留

| 店家 | 區域／原因 | 特色／來源 |
| --- | --- | --- |
| 板前屋炭烤鰻魚飯 | 南港 |  [來源](https://marsfood.tw/eeltaipei-nangang/) |
| 林記麻醬麵 | 南港 |  [來源](https://anise.tw/287964) |
| 南港炒牛肉店 | 南港 |  [來源](https://ifoodie.tw/restaurant/5ba995fe23679c6d5eaaa3a3-%E5%8D%97%E6%B8%AF%E7%82%92%E7%89%9B%E8%82%89%E5%BA%97) |
| 阿春鵝肉 | 南港 |  [來源](https://auntie.tw/chung-goose/) |
| 春來蚵仔麵線 | 市政府 |  [來源](https://chunlaikezai.weebly.com/) |
| 南港老張燒餅店 | 南港 |  [來源](https://ifoodie.tw/restaurant/559d0bdec03a103ee86c3758) |
| 正宗泰國菜小吃 | 南港 |  [來源](https://ifoodie.tw/restaurant/579f8eb02756dd715c15ef20-%E6%AD%A3%E5%AE%97%E6%B3%B0%E5%9C%8B%E8%8F%9C) |
| 邱家麵線臭豆腐 | 南港 |  [來源](https://ifoodie.tw/restaurant/6546ee15927f80129c155e36-%E9%82%B1%E5%AE%B6%E9%BA%B5%E7%B7%9A%E8%87%AD%E8%B1%86%E8%85%90) |
| Omakase 無菜單麵攤 | 南港 |  [來源](https://ifoodie.tw/restaurant/6304e456baf6d350e3b2f56b-%E7%84%A1%E6%8B%9B%E7%89%8C%E9%BA%B5%E6%94%A4) |
| 鴨香飽 | 內湖 | 公開來源對3號／5號記載不一致，原址與座標保留，待店家確認。 [來源](https://ifoodie.tw/restaurant/640b3189d20d874a5186f09c-%E9%B4%A8%E9%A6%99%E9%A3%BD) |
| 懶的鳥小姐 | 內湖／東湖 |  [來源](https://ifoodie.tw/restaurant/601929ff2261393617d72fcc) |
| 阿財香菇肉羹（內湖店） | 內湖 |  [來源](https://www.ubereats.com/tw/store/阿財香菇肉羹/jwMcT-PsWYasS5II-tkG4Q) |
| 素配灶咖（內湖店） | 內湖 |  [來源](https://yiai.merit-times.com/lifestyle/restaurants/764) |
| 布夏拉提咖啡 | 內湖 |  [來源](https://ifoodie.tw/restaurant/55a6771ec03a104df53ca47b-%E5%B8%83%E5%A4%8F%E6%8B%89%E6%8F%90%E5%92%96%E5%95%A1) |
| Timama Kitchen | 內湖 |  [來源](https://ifoodie.tw/restaurant/55a5f549c03a102ec1415a8e-Timama-Deli-Cafe) |
| 自家屋珈琲焙煎所 | 內湖 |  [來源](https://kakapengpeng.com/cafe/6fad1ed3-1203-4d0a-af66-b9762867313c) |
| CHILL CAFE 去喝咖啡 | 內湖 |  [來源](https://www.foodpanda.com.tw/chain/cd8qc/chill-cafe-qiu-ka-pei) |
| 安德威洋酒 | 內湖 |  [來源](https://shop1688.com.tw/aom20210126002/) |
| 書與咖啡&喵甜圈 | 南港 |  [來源](https://food.timetables.tw/restaurant/ChIJ1ZAwuFqrQjQREgLj6Squj9U/) |
| 陋巷咖啡廳 | 南港 |  [來源](https://metrobites.app/taipei/nangang/food/陋巷咖啡廳) |
| 賽沃克咖啡專門店 SideWalk Espressobar | 松山 |  [來源](https://ifoodie.tw/restaurant/5c219e8d2261393f2473ee73) |
| 配個咖啡吧 PEG Coffee | 信義 |  [來源](https://ifoodie.tw/restaurant/559d93b1c03a103ee86c8c3d-%E9%85%8D%E5%80%8B%E5%92%96%E5%95%A1%E5%90%A7PEG-COFFEE-%E8%87%AA%E5%AE%B6%E7%83%98%E7%84%99) |
| 駱師傅法式冰淇淋之家 | 市政府 |  [來源](https://icemaster.waca.tw/cn/about) |
| OH Snow | 市政府 |  [來源](https://www.google.com/maps/search/?api=1&query=OH%20Snow%20台北市信義區永吉路120巷72號1樓) |
| 又一村水餃麵食（遼寧創始店） | 中山／遼寧街 |  [來源](https://ifoodie.tw/restaurant/5fdc2e5e2261392d3cf5ac97-%E5%8F%88%E4%B8%80%E6%9D%91%E6%B0%B4%E9%A4%83-%E9%BA%B5%E9%A3%9F) |
| 好人好室 x 七二聚場 | 中山／赤峰街 |  [來源](https://www.walkerland.com.tw/article/view/360716) |
| 好土：home to | 中山／赤峰街 |  [來源](https://comma-lifestyle.ghost.io/hometo_bookstore/) |
| 慢工快活咖啡（兒子店） | 大稻埕 |  [來源](https://www.iceo.tw/2026/09/blog-post_887.html) |
| 瞳咖啡 See You Coffee | 大稻埕 |  [來源](https://nowhot01.com/seeucoffee/) |
| 爐鍋咖啡 Luguo Cafe 小藝埕 | 大稻埕 |  [來源](https://ifoodie.tw/restaurant/559d064dc03a103ee86c34bf) |
| 菸花 Op.118.2 | 大稻埕 |  [來源](https://ifoodie.tw/restaurant/616f92dc781cc0521622490d) |
| A.B.D. Coffee & Life | 中正 |  [來源](https://vocus.cc/article/69d71658fd897800014ba743) |
| 有隻貓咖啡 | 台電大樓 |  [來源](https://travel.yam.com/place/13878) |
| 梅笑糧行 | 萬華 |  [來源](https://www.google.com/maps/search/?api=1&query=梅笑糧行%20台北市萬華區西園路一段37號) |
| Belly Daily | 科技大樓／大安 |  [來源](https://ifoodie.tw/restaurant/5bc02946f524683ed7c65b16) |
| 雙貓戲絲堂 | 忠孝復興 |  [來源](https://swdorder.com/vendor_page.php?vendor_id=24) |
| Trueway 司康研究所&甜點取物所 | 永康街／東門 |  [來源](https://www.walkerland.com.tw/subject/view/397808) |
| 小米酒咖啡館 | 東區／大安 |  [來源](https://ifoodie.tw/restaurant/559dc378c03a103ee86ca75f) |

| 阿龐師手撥法養生堂 | 內湖 | 名單「阿龐師手撥法養生館」對應既有店家。[來源](https://www.atshop.com.tw/faq.php?CNo=4) |

## 合併別稱與跨圖重複

| 店家 | 區域／原因 | 特色／來源 |
| --- | --- | --- |
| 老眷村煎餅 | 同一店家別稱或跨圖重複，不重複新增。 |   |
| 木西製甜所 Moosi | 同一店家別稱或跨圖重複，不重複新增。 |   |
| 木西製甜所 Moosi | 同一店家別稱或跨圖重複，不重複新增。 |   |

## 沒有放入

| 店家 | 區域／原因 | 特色／來源 |
| --- | --- | --- |
| 成德市場外面的小蒸餃攤 | 只有成德市場外的位置描述，未能唯一確認攤名與攤位。 |   |
| 同德路上後山埤捷運站對面的金仙滷肉飯 | 同名金仙有多分店，未確認圖片指定的後山埤同德路分店，避免套用南港路分店。 |   |
| 細川涼麵 | 查到細川麵館舊食記，但缺近期可交叉確認的營業狀態。 |   |
| 碗粿 | 只有餐點名稱「碗粿」，沒有可唯一識別的店名。 |   |
| 工地鹹水雞 | 公開資料有同德路31號、同德街33號等差異，缺近期營業與座標確認。 |   |
| 成德市場裡的海鮮麵 | 市場內有溫州大餛飩等販售海鮮麵，未能唯一對應圖片指的攤位。 |   |
| Mo’s Kitchen | 舊信義店已搬遷；北投新址只有不可靠轉載，未確認現址。 |   |
| 二花早餐店 | 店名與光明路19號已確認，但未取得可靠店家座標；Esri僅回傳街段插值，故暫緩。 |  [來源](https://chewmap.com/restaurants/restaurant-38469-8fc535f5?returnTo=%2Ffood%2Ftaipei%2Fbrunch) |
| 北投甜甜圈 | 查到DoDo.Donut大同街舊推薦，但通稱可能指不同攤位，尚缺可確認的現況。 |   |
| 上清料理 | 大興街與泉源路合作店資訊並存，未確認圖片所指營業據點。 |   |
| Parasite Coffee | 查到活動場地及B1地址，未確認固定店面與常態營業狀態。 |   |
| 懷念有機豆花 | 查到克強路6號登記及早年食記，缺近期可確認的營業狀態。 |   |
| 陽光廚房 | 查到環山路與陽光街兩組地址，尚未確認同一店家及現址。 |   |
| 王記甘草芭樂 | 未確認內湖固定攤位或可回查的營業地點。 |   |
| RayNina Florist | 相關商家索引無有效店家頁，未確認現址；不據此判定歇業。 |   |
| 珈飛咖啡小賣所 | 未能確認正式名稱、固定地址及營業狀態。 |   |
| PuffMomo餅乾泡芙 | 未找到可交叉確認的店家頁、地址及營業狀態。 |   |
| Gauza Cafe安安咖啡 | 搜尋多指向板橋嘣啾×GAUZA，無法確認萬華安安咖啡，未套用同名店資料。 |   |
| 文昌街豆莢甜點 | 查到豆莢Teugiab及文昌街資料，但尚未交叉確認現址、店面與營業狀態。 |   |
| 鴻記蔥油餅 | 景中街9號與10號資料並存，未能確認實際攤位及可靠座標。 |   |
| 柔兒手工水餃 | 地址僅為景文街17號後方，缺可核實的攤位入口與座標。 |   |

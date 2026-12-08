# 台派店家連結補充查證｜2026-12-08

補充10家：新增7家、補強0家、暫緩3家。原有1418筆全部保留，更新後1425筆。

更新前版本：`6d079f6f22fbb090e98fd72a5a3e7fff10811376`；備份分支：`backup/before-taipai-links-20261208`。前次三張截圖的歷史報告保持原樣，本報告記錄後續補充結果。

## 新增

| 店家 | 地區 | 地址 | 座標來源 |
| --- | --- | --- | --- |
| Mo's Kitchen 亮萌私房料理 | 北投 | 台北市北投區大業路554號1樓 | Google 地圖店家頁：25.135258,121.496915；2026-12-08查證 |
| 北投甜甜圈 DoDo.Donut 生ドーナッ専売 | 北投 | 台北市北投區大同街203之2號 | Esri World Geocoding Service：PointAddress（門牌定位） |
| Parasite Coffee 寄生咖啡 | 士林 | 台北市士林區中山北路五段505巷44弄2號B1 | Esri World Geocoding Service：PointAddress（門牌定位） |
| 珈飛咖啡小賣所 Coffee stand139 | 大橋頭／大同 | 台北市大同區寧夏路139號 | Esri World Geocoding Service：PointAddress（門牌定位） |
| PuffuMomo 餅乾泡芙 | 大稻埕 | 台北市大同區迪化街一段48號前廣場 | Esri World Geocoding Service：PointAddress（門牌定位） |
| Gauza 安安咖啡 | 西門／萬華 | 台北市萬華區長沙街二段88號1樓 | Google 地圖店家頁：25.040367,121.5049；2026-12-08查證 |
| 豆莢 Teugiab | 信義安和 | 台北市大安區文昌街274號1樓 | Esri World Geocoding Service：PointAddress（門牌定位） |

## 未收錄

- 二花早餐店：地址已確認為光明路19號，但Esri只回傳StreetAddress街段插值；Google本次遇到異常流量限制，未取得可靠店家座標，暫緩收錄。
- 鴻記蔥油餅：近期食記記載景中街10號，外送頁記載9號；Google本次存取受限，未排除攤位入口差異，暫緩收錄。
- 柔兒手工水餃：公開資料仍只有景文街17號後面；未取得可核實的攤位入口座標，不以17號門牌代替後方攤位。

## 查證與驗證限制

- Google搜尋出現明確異常流量驗證，本次停止該來源，不繞過驗證。
- Esri只採PointAddress且分數100，不使用街段插值。
- 門牌定位不是攤位中心；PuffuMomo以48號門牌定位，地址明列前廣場。
- 手機375×812與互動地圖未完成實機驗證；此環境無調整瀏覽器尺寸能力，線上卡片與篩選另行驗證。

每店原始分享連結、交叉查證來源及定位結果見 [JSON紀錄](taipai-links-20261208.json)。卡片台派標籤依使用者提供名單，不額外推論店家政治立場。

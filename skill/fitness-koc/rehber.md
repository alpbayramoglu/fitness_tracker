# Kanıta dayalı rehber

Değerlendirme ve program önerileri bu dosyadaki ilkelere dayanır. Her ilkenin yanında kaynağı var.
Kaynaklar Crossref kayıtlarıyla (başlık, ilk yazar, dergi, DOI) doğrulandı. Öneride kaynağı kısa etiketle an: `[Schoenfeld 2017]`.
Buradaki aralıklar sağlıklı yetişkinler için genel başlangıç noktasıdır. Kişiye göre ayarla, kesin kural gibi sunma.

## Antrenman hacmi ve sıklığı

- **Haftalık set, kas grubu başına:** Hacim arttıkça kas gelişimi artıyor, ama artış giderek azalıyor. 10+ set/hafta, 5 setin altına göre belirgin şekilde daha fazla kazanım sağladı. Başlangıç için 10–20 set makul bir aralık; güç kazanımı hacme daha az duyarlı.
  [Schoenfeld 2017] https://doi.org/10.1080/02640414.2016.1210197 · [Pelland 2025] https://doi.org/10.1007/s40279-025-02344-w
- **Dolaylı setler:** Bileşik hareketler yardımcı kasları da çalıştırır (press → triceps, row/pulldown → biceps). 67 çalışmalık meta-regresyonda
  dolaylı setleri yarım sayan yöntem sonuçları en iyi açıkladı. `analiz.py` "dolaylı dahil" sayısını böyle hesaplar; hangi hareketin hangi kasa
  sayılacağı bizim basitleştirmemiz. Kol hacmini değerlendirirken iki sayıya da bak.
  [Pelland 2025] https://doi.org/10.1007/s40279-025-02344-w
- **Sıklık:** Haftalık set eşitken sıklığın kas gelişimine belirgin etkisi görünmüyor; eski meta-analiz ≥2 günü daha iyi bulmuştu, sonraki
  ikisi bunu doğrulamadı. Güçte ise sıklık arttıkça kazanım artıyor, ama azalan getiriyle; hacim eşitlenince fark küçülüyor [Grgic 2018]. Pratikte haftada 2 gün yine iyi bir varsayılan: haftalık
  hacmi daha kısa ve daha dinç seanslara böler. Haftalık seti tamamlayan birine sırf "sıklık 1" diye program değiştirtme.
  [Schoenfeld 2016] https://doi.org/10.1007/s40279-016-0543-8 · [Schoenfeld 2019] https://doi.org/10.1080/02640414.2018.1555906 ·
  [Grgic 2018] https://doi.org/10.1007/s40279-018-0872-x · [Pelland 2025]
- **Seviyeye göre başlangıç:** Yeni başlayan haftada 2–3 gün tüm vücut; orta seviye 3–4 gün; ileri seviye 4–6 gün bölünmüş program.
  [ACSM 2009] https://doi.org/10.1249/mss.0b013e3181915670

## Program tipi (split)

Hacim eşit olduğunda split ve full body benzer güç ve kas kazanımı sağlıyor; belirleyici olan kas grubu başına haftalık set.
Tip seçimi bu yüzden gün sayısına, seans süresine, toparlanmaya ve tercihe göre yapılır.
[Ramos-Campo 2024] https://doi.org/10.1519/jsc.0000000000004774

| Tip | Gün/hafta | Kas grubu sıklığı | İyi yanı | Dikkat |
|---|---|---|---|---|
| Full body | 2–4 | 2–4 | Az günle yüksek sıklık; yeni başlayan için ideal | Her seansta bacak + bileşikler; ağır squat/deadlift'i farklı günlere dağıt |
| Upper / Lower | 4 | 2 | Dengeli, esnek, toparlanma kolay | Lower günleri ağır; squat ve deadlift'i iki lower gününe böl |
| PPL (3 gün) | 3 | 1 | Basit | Sıklık 1: haftalık seti tek seansa sığdırmak zor; ancak kısıtlı zamanda |
| PPL (6 gün) | 6 | 2 | Yüksek hacim, odaklı seanslar | Çok gün; toparlanma, uyku ve iş yükü uygun olmalı |
| PPL + Upper/Lower | 5 | ~2 | 5 günde her kas ~2 kez | Gün sırası önemli (Legs ile Lower arka arkaya gelmesin) |
| Torso / Limbs | 4 | 2 | Kollar ve bacaklar birlikte; üst vücut bileşikleri tek günde | Limbs günü uzun olabilir |
| Arnold (göğüs+sırt / omuz+kol / bacak) | 3 veya 6 | 1–2 | Antagonist süper setlerle zaman kazancı | 3 günlük versiyonda sıklık 1 |
| Bro split (her gün bir kas grubu) | 5 | 1 | Seans başı yüksek hacim, sevilen format | Sıklık 1; seansın sonundaki setler yorgun geçer. Hacim eşitse kas gelişimi benzer [Schoenfeld 2019] |
| Güç / powerlifting | 3–4 | squat/bench/deadlift 1–3 | Ana kaldırışlarda beceri ve güç | Hipertrofi hacmi için yardımcı hareketler gerekir; ağır günleri ayır |

Seçim ilkeleri:
- **Gün sayısı** ilk filtre: 2–3 gün → full body; 4 gün → upper/lower ya da torso/limbs; 5 gün → PPL + upper/lower;
  6 gün → PPL ×2. Kullanıcının tercih ettiği tip bu sınırla uyumluysa onu kullan.
- **Yorgunluk profili** ağırsa (squat/deadlift toparlanması 3+ gün): squat ve deadlift'i farklı günlere ve aralarında ≥48 saat
  olacak şekilde yerleştir; full body'de ağır bileşikleri günlere dağıt (ör. A günü squat, B günü deadlift).
- **Seans süresi** kısaysa (≤45 dk): sıklığı artırıp seans başı seti azalt, süper set/drop set kullan [Iversen 2021].
- **Hedef:** güç ağırlıklıysa ana kaldırışlar haftada 2–3 kez düşük tekrarla; estetik/men's physique hedefinde öncelikli bölgeler
  (omuz, sırt genişliği, üst göğüs, kollar) daha yüksek hacimle ve seansın başında.
  [Iversen 2021] https://doi.org/10.1007/s40279-021-01490-1

## Yoğunluk, tükeniş ve dinlenme

- **Tükenişe yakınlık:** Tükenişe kadar gitmek, tükenişe yakın bırakmaya göre belirgin ek kas gelişimi sağlamıyor. Kas gelişimi sete tükenişe yaklaştıkça artma eğiliminde, güç ise buna daha az duyarlı. Pratikte: izolasyonda RIR 0–2, ağır bileşiklerde RIR 1–3.
  [Refalo 2022] https://doi.org/10.1007/s40279-022-01784-y · [Robinson 2024] https://doi.org/10.1007/s40279-024-02069-2
- **Tükeniş ve toparlanma:** Tükenişe giden setler toparlanma süresini belirgin şekilde uzatıyor. Ağır bileşik hareketlerde tükenişten kaçınmak sonraki antrenmanları korur.
  [Morán-Navarro 2017] https://doi.org/10.1007/s00421-017-3725-7
- **Yük:** Setler tükenişe yakın yapıldığında hafif ve ağır yükler benzer kas gelişimi sağlıyor; güç için ağır yük daha üstün. Yük seçimini ekleme ve hedefe göre yap.
  [Schoenfeld 2017b] https://doi.org/10.1519/jsc.0000000000002200
- **Set arası dinlenme:** Antrenmanlı kişilerde bileşiklerde ~3 dk, 1 dakikaya göre güç ve kas kazanımında daha iyi. İzolasyonda 1–2 dk genelde yeterli.
  [Schoenfeld 2016b] https://doi.org/10.1519/jsc.0000000000001272
- **Hareket açıklığı:** Kasın uzamış pozisyonunda çalışmak kas gelişimi için avantajlı görünüyor.
  [Pedrosa 2021] https://doi.org/10.1080/17461391.2021.1927199
- **Rectus femoris:** Hem kalçayı hem dizi geçer; squat/leg press'te kalça da açıldığı için az çalışır, tek eklemli diz ekstansiyonu daha uygun. Leg extension'da kalça daha açıkken (40° vs 90° fleksiyon, sırtlık yatık) rectus femoris daha çok büyüdü (10 hf, antrenmansız 22 erkek; tek çalışma, kanıt sınırlı).
  [Larsen 2024] https://doi.org/10.1080/02640414.2024.2444713
- **Squat vs leg press:** Quad kas gelişimini doğrudan karşılaştıran randomize çalışma bulunamadı (2026-12). 10 haftalık karşılaştırmada squat, maksimal squat gücüne daha iyi aktardı; abstract'ta kas gelişimi farkı raporlanmıyor. Hipertrofi için ikisi de çok eklemli quad hareketi; seçim sakatlık/yorgunluk/tercihe göre.
  [Rossi 2018] https://doi.org/10.23736/S0022-4707.16.06698-6
- **Triceps, kol pozisyonu:** Kablo ile overhead extension, nötr kol (pushdown tipi) pozisyona göre 12 haftada daha fazla triceps hacmi artışı sağladı: long head +%28,5 vs +%19,6, lateral+medial +%14,6 vs +%10,5, tüm triceps +%19,9 vs +%13,9 (MRI). Overhead'de kullanılan ağırlık %34–39 daha düşüktü. Tek çalışma, 21 kişi, kol içi karşılaştırma, ROM 90–0°; sadece pushdown tipiyle kıyaslandı, "tüm hareketlerden üstün" değil.
  [Maeo 2023] https://doi.org/10.1080/17461391.2022.2100279
- **Triceps, bileşik vs izole:** Bench press tek başına triceps'te anlamlı büyüme sağlamadı; lying triceps press long head'i, bench press lateral head'i daha çok büyüttü (43 erkek, randomize). İtiş setleri long head için izole çalışmanın yerini tutmaz.
  [Brandão 2020] https://doi.org/10.1519/JSC.0000000000003550
- **Biceps, hareket açıklığı ve varyasyon:** Preacher curl'de ilk açıklık (kol düz, 0–68°) son açıklığa göre distal biceps'i daha çok büyüttü (19 kadın, kol içi). Preacher distal, incline curl proksimal bölgede daha çok kalınlık artışı sağladı (63 kadın, randomize). Direnç profili eşitlenince preacher ve Bayesian (omuz geride) kablo curl benzer sonuç verdi (15 erkek, kol içi). Sonuç: varyasyonlar bölgesel fark yaratabilir; toplam gelişimde büyük fark kanıtı yok, karışık.
  [Pedrosa 2023] https://doi.org/10.3390/sports11020039 · [Kassiano 2025] https://doi.org/10.1055/a-2517-0509 · [Attarieh 2025] https://doi.org/10.1002/ejsc.12279
- **Yan omuz:** Kablo ve dumbbell lateral raise, antrenmanlı kişilerde 8 haftada benzer yan omuz kalınlığı artışı (%3–5) sağladı (24 kişi, kol içi, tükenişe 5 set × 2/hf). Varyasyon seçimi tercih/eklem rahatlığına göre.
  [Larsen 2025] https://doi.org/10.3389/fphys.2025.1611468
- **Yan omuz, overhead press vs lateral raise:** Kas gelişimini karşılaştıran çalışma bulunamadı (2026-12); yalnız EMG. Antrenmanlı 13 erkekte (%60 1RM, 12 tekrar) orta deltoid aktivasyonu lateral raise'te %30, shoulder press'te %28 MVIC, fark anlamlı değil; shoulder press ön deltoidi, lateral raise arka deltoidi daha çok çalıştırdı. 8 vücut geliştiricide ense arkası barbell press, önden press ve makine press'e göre orta deltoidi daha çok aktive etti; önden press göğsü daha çok kullandı. EMG kas gelişimini öngörmek için zayıf kanıt.
  [Campos 2020] https://doi.org/10.2478/hukin-2020-0033 · [Coratella 2022] https://doi.org/10.3389/fphys.2022.825880
- **Pull-up / pulldown varyasyonları:** Kas gelişimini karşılaştıran çalışma bulunamadı (2026-12); yalnız EMG. Chin-up'ta biceps ve göğüs, pull-up'ta alt trapez daha aktif; lat benzer. Pulldown'da pronasyon tutuş supinasyona göre lat aktivasyonunu artırdı, tutuş genişliği fark yaratmadı. EMG kas gelişimini öngörmek için zayıf kanıt.
  [Youdas 2010] https://doi.org/10.1519/JSC.0b013e3181f1598c · [Lusk 2010] https://doi.org/10.1519/JSC.0b013e3181ddb0ab
- **Karın ve bölgesel yağ:** 6 hafta, haftada 5 gün karın egzersizi (diyet sabit) karın yağını, bel çevresini ve yağ oranını değiştirmedi (24 sedanter kişi, randomize). Kilolu erkeklerde 10 hafta, haftada 4 × ~57 dk karın dayanıklılık çalışması gövde yağını koşuya göre ~0,7 kg daha fazla azalttı; toplam yağ kaybı benzerdi. Pratikte bölgesel yağ yakımı ya yok ya da çok küçük; karın görünürlüğü toplam yağ kaybına bağlı. Karın kasını büyütmeye özgü güçlü çalışma bulunamadı (2026-12); genel hacim/yük ilkeleri varsayılır.
  [Vispute 2011] https://doi.org/10.1519/JSC.0b013e3181fb4a46 · [Brobakken 2023] https://doi.org/10.14814/phy2.15853
- **Ön kol:** Ön kol kas gelişimini ölçen kontrollü çalışma bulunamadı (2026-12); mevcut çalışmalar güç ölçüyor. Genel hacim/tükenişe yakınlık ilkeleri geçerli varsayılır, kanıt sınırlı.

## Toparlanma, yorgunluk ve deload

- **Deload:** Uzman konsensüsüne göre deload, toparlanmayı desteklemek için antrenman yükünün planlı olarak azaltıldığı bir dönem. Uygulamada genellikle 4–8 haftada bir, yaklaşık bir hafta, çoğunlukla set sayısı azaltılarak yapılıyor. Kanıt uygulayıcı görüşüne dayanıyor, deneysel kanıt sınırlı. Randomize bir çalışmada (39 kişi, 9 hafta) ortada 1 hafta tamamen ara vermek kas
  gelişimini değiştirmedi, bacak gücü kazanımını ise azalttı. Bu yüzden bırakmak yerine set azaltılır ve takvime göre değil, işaretlere göre yapılır.
  [Bell 2023] https://doi.org/10.1186/s40798-023-00633-0 · [Coleman 2024] https://doi.org/10.7717/peerj.16777
- **Uyku:** Yetişkinlere gecede en az 7 saat öneriliyor. Diyet sırasında uyku kısıtlanınca verilen kilonun daha büyük kısmı yağsız kütleden gidiyor.
  [Watson 2015] https://doi.org/10.5665/sleep.4716 · [Nedeltcheva 2010] https://doi.org/10.7326/0003-4819-153-7-201010050-00006
- **Az uyku ve direnç antrenmanı:** Kısa uykuyla kas kazanımını uzun süre izleyen iyi bir çalışma bulunamadı (2026-12). Eldekiler: 10 haftalık pilotta
  uyku eğitimi alan grup benzer yağsız kütle (1,7 vs 1,3 kg, fark anlamsız) ama daha çok yağ kaybı elde etti (23 antrenmansız erkek). Art arda kısa uyku çok
  eklemli hareketlerde gücü düşürebilir, tek eklemlilerde düşürmüyor. 5 gece 4 saat yatakta kalmak kas protein sentezini düşürdü, egzersizle
  bu düşüş görülmedi. Cut'ta etki daha belirgin: 5,5 saatlik uykuda yağsız kütle kaybı %60 arttı (10 kilolu kişi, 14 gün, antrenmansız).
  Kişi alıştığını sanabilir: 2 hafta 6 saat yatakta kalanlarda bilişsel performans düşmeye devam ederken uykululuk hissi az arttı.
  [Jåbekk 2020] https://doi.org/10.23736/S0022-4707.20.10136-1 · [Knowles 2018] https://doi.org/10.1016/j.jsams.2018.01.012 ·
  [Saner 2020] https://doi.org/10.1113/JP278828 · [Nedeltcheva 2010] · [Van Dongen 2003] https://doi.org/10.1093/sleep/26.2.117
- **Stres:** Kronik psikolojik stres, ağır antrenmandan sonra kas işlevinin toparlanmasını yavaşlatıyor.
  [Stults-Kolehmainen 2014] https://doi.org/10.1519/jsc.0000000000000335
- **Bileşik hareketlerin yorgunluğu:** Ağır squat ve deadlift gibi hareketlerin daha fazla yorgunluk yarattığı ve tükenişe yakınlıkla toparlanmanın uzadığı iyi biliniyor. Programda bu hareketleri ayrı günlere koy, arka arkaya getirme, hedef RIR'ı 2–3'te tut. Hacmin bir kısmını daha az yorucu varyasyonlara (hack squat, leg press, RDL) kaydır. Kullanıcının verisinde `analiz.py yorgunluk` bunun etkisini ölçer.

## Kardiyo

- **Güç antrenmanıyla birlikte:** Güncel meta-analize göre eşzamanlı antrenman kas büyümesini ve maksimal gücü belirgin bozmuyor, patlayıcı gücü ise azaltabiliyor. Eski çalışmalar, özellikle koşuda ve sık/uzun kardiyoda etkileşimin daha belirgin olduğunu gösteriyor. Mümkünse ağır bacak antrenmanından ayrı zamana, düşük darbeli kardiyo (bisiklet, yürüyüş) tercih et.
  [Schumann 2021] https://doi.org/10.1007/s40279-021-01587-7 · [Wilson 2012] https://doi.org/10.1519/jsc.0b013e31823a3e2d
- **Yağ kaybı:** HIIT ile orta tempolu sürekli kardiyo benzer yağ kaybı sağlıyor; seçim sürdürülebilirliğe göre.
  [Wewege 2017] https://doi.org/10.1111/obr.12532
- **Sağlık için minimum:** Haftada 150–300 dk orta ya da 75–150 dk yüksek şiddetli aerobik aktivite ve haftada ≥2 gün kas güçlendirme.
  [Bull 2020] https://doi.org/10.1136/bjsports-2020-102955
- **Adım:** Ölüm riskindeki azalma 60 yaş altında ~8.000–10.000, 60 üstünde ~6.000–8.000 adımda plato yapıyor.
  [Paluch 2022] https://doi.org/10.1016/s2468-2667(21)00302-9

## Yaş

- **İleri yaş:** Direnç antrenmanı ileri yaşta güvenli ve etkili. Haftada 2–3 gün, ilerleyici yüklenme, denge ve güç (hız) çalışmasıyla birlikte önerilir. 40+ kullanıcıda toparlanma süresini ve eklem durumunu daha çok gözet.
  [Fragala 2019] https://doi.org/10.1519/jsc.0000000000003230
- **Kas güçlendirme ve sağlık:** Haftada 30–60 dakika kas güçlendirme, ölüm ve kronik hastalık riskinde en büyük azalmayla ilişkili.
  [Momma 2022] https://doi.org/10.1136/bjsports-2021-105061

## Beslenme

- **Protein:** Kas kazanımında fayda ~1.6 g/kg/gün'de plato yapıyor (güven aralığının üstü ~2.2 g/kg). Cut'ta, özellikle düşük yağ oranında, yağsız kütle başına 2.3–3.1 g/kg. Öğün başına ~0.4 g/kg, ≥4 öğün.
  [Morton 2017] https://doi.org/10.1136/bjsports-2017-097608 · [Helms 2014a] https://doi.org/10.1123/ijsnem.2013-0054 · [Schoenfeld 2018] https://doi.org/10.1186/s12970-018-0215-1
- **Protein, 1.6'nın altı:** 1.6 kesin alt sınır değil, ortalama eşik. Morton'un güven aralığı ~1.0–2.2 ve eğri anlamlı
  çıkmadı. Kısa süreli metabolik çalışmalarda nitrojen dengesi ~1.4 g/kg'da sağlandı (önerilen alım 1.6–1.76), Lemon'da
  diyetler arasında kazanım farkı yok. Buna karşılık kas kazanımını ölçen en büyük meta-analizde 65 yaş altında fayda ≥1.6'da
  anlamlı (1.2–1.59 sadece 65+), IAAO ile ihtiyaç ~1.7 (güvenli ~2.2; habitüel alım bu tahmini şişirebilir). Pratik: bulk/bakımda
  1.6 yeterli, 1.3–1.4 muhtemelen kazanımın çoğunu verir; cut'ta yüksek tarafta kal. (Web ile doğrulandı 2026-10-22.)
  [Tarnopolsky 1992] https://pubmed.ncbi.nlm.nih.gov/1474076/ · [Lemon 1992] https://doi.org/10.1152/jappl.1992.73.2.767 ·
  [Nunes 2022] https://doi.org/10.1002/jcsm.12922 · [Bandegan 2017] https://doi.org/10.3945/jn.116.236331 ·
  [Tinline-Goodfellow 2020] https://doi.org/10.3389/fnut.2020.00055 · [Tagawa 2020] https://doi.org/10.1093/nutrit/nuaa104
- **Cut hızı:** Haftada vücut ağırlığının %0.5–1'i.
  [Helms 2014b] https://doi.org/10.1186/1550-2783-11-20
- **Cut'ta yağsız kütle ve güç:** Enerji açığı direnç antrenmanıyla yağsız kütle kazanımını engelliyor (~500 kcal/gün açıkta kazanım sıfıra
  iniyor), güç artışını ise belirgin bozmuyor. Yani cut'ta ağırlıklar artarken yağsız kütlenin artmaması beklenen durum; korumak için açığı 500 kcal'in altında tut.
  [Murphy 2022] https://doi.org/10.1111/sms.14075
- **Yağsız kütle kas demek değildir:** Su, glikojen, organlar ve yağ dokusunun yağsız kısmı da içindedir. Yaygın modelde yağ dokusunun %15'i
  yağsızdır; bu yüzden 1 kg yağ kaybı, hiç kas gitmeden yağsız kütleyi ~0,18 kg düşürür (DXA için kurulmuş model, kişide kaba tahmin). Glikojen 3–4 katı
  suyla depolanır, diyet başında ve sonunda ölçümü oynatır. Navy yönteminde 1 cm bel ya da boyun farkı tahmini ~0,6 kg kaydırır; tek ölçümle değil, haftalar arası ortalamayla yorumla.
  [Abe 2019] https://doi.org/10.1007/s40279-018-1020-3 · [Abe 2020] https://doi.org/10.14283/jfa.2019.34 · [Kreitzman 1992] https://doi.org/10.1093/ajcn/56.1.292S
- **Bulk:** Yağ kazanımını sınırlamak için ılımlı kalori fazlası ve yavaş kilo artışı (antrenman yaşı arttıkça daha yavaş).
  [Iraki 2019] https://doi.org/10.3390/sports7070154
- **Fazlanın büyüklüğü:** 8 haftalık çalışmada (17 antrenmanlı kişi) kilonun hızlı artması esas olarak yağı artırdı, kas kalınlığına belirgin ek katkısı
  görülmedi. Küçük örneklem. Hedef hız orta seviye için haftada vücut ağırlığının ~%0,25–0,5'i, ileri seviyede daha yavaş.
  [Helms 2023] https://doi.org/10.1186/s40798-023-00651-y · [Iraki 2019]
- **Gerçekçi kas kazanımı ve FFMI:** Sağlıklı erkeklerde direnç antrenmanı çalışmalarının ortalama kazanımı ~1,5 kg (111 çalışma, süreleri farklı); yaş sonucu
  açıklamadı. FFMI (yağsız kütle ÷ boy²) genç erkeklerde ortanca 18,9 ve erkeklerde yaşla değişmiyor; steroid kullanmayan sporcularda üst sınır ~25
  (öncü bulgu). Yöntemler farklı olduğundan (BIA, Navy) kişisel FFMI kaba kıyastır. En iyi tahmin kişinin kendi önceki bulk'ındaki yağsız kütle payıdır.
  [Benito 2020] https://doi.org/10.3390/ijerph17041285 · [Schutz 2002] https://doi.org/10.1038/sj.ijo.0802037 · [Kouri 1995] https://doi.org/10.1097/00042752-199510000-00003
- **Takviye:** Kreatin monohidrat 3–5 g/gün, güvenli ve etkili. Kafein antrenmandan ~60 dk önce 3–6 mg/kg.
  [Kreider 2017] https://doi.org/10.1186/s12970-017-0173-z · [Guest 2021] https://doi.org/10.1186/s12970-020-00383-4
- **Omega-3, D vitamini, magnezyum ve kas kütlesi:** Omega-3, plaseboya göre yağsız kütleyi anlamlı artırmadı (11 çalışma, meta-analiz). D vitamini, kan düzeyi >25 nmol/L olan yetişkinlerde kas gücünü değiştirmedi; eksiklikte (<25) kalça kas gücünde büyük artış (2 çalışma, az veri). Plasebo kontrollü RCT meta-analizi D vitamininin kas sağlığına yararını desteklemedi. Magnezyum, sporcu ve aktif kişilerde kas gücü/gücü artırmadı; fayda yaşlı ve eksikliği olanlarda. Pratik: bu takviyeler eksiklik yoksa kas kazanımını artırmaz; eksiklik tahlille saptanır, düzeltme hekimle.
  [Delpino 2021] https://doi.org/10.1016/j.clnesp.2021.05.002 · [Stockton 2011] https://doi.org/10.1007/s00198-010-1407-y · [Bislev 2021] https://doi.org/10.1002/jbmr.4412 · [Wang 2017] https://doi.org/10.1684/mrh.2018.0430
- **Arginin:** Kuvvet/hipertrofi için önerme. Akut 6 g kas kan hacmini artırdı ama kuvveti artırmadı; kuvvet odaklı
  meta-analizler (az çalışma) etki bulmuyor. Viribay 2020'nin pozitif etkisi (aerobik ES ~0.84, anaerobik ~0.24) hatalı
  hesaplama eleştirisi aldı. Oral arginin bağırsakta büyük ölçüde yıkılır; plazma arginini sitrülin daha iyi yükseltir.
  Sağlıklı bireylerde GI yan etki artışı anlamlı bulunmadı. Tansiyon ilacı/damar genişletici kullanana hekim onayı.
  [Alvares 2012] https://doi.org/10.1139/h11-144 · [Viribay 2020] https://doi.org/10.3390/nu12051300 ·
  [Trexler 2025] https://doi.org/10.3390/nu17142375 · [Schwedhelm 2008] https://doi.org/10.1111/j.1365-2125.2007.02990.x ·
  [Amino Acids 2023 güvenlik SR] https://doi.org/10.1007/s00726-023-03354-6
- **Sitrülin / sitrülin malat:** Opsiyonel, etkisi küçük. Akut kullanım yüksek yoğunluklu kuvvet/güç işinde küçük fayda
  (Hedges g 0.20, 12 çalışma; her çalışmanın CI'ı tek başına sıfırı kesiyor). Tükenişe kadar tekrarda +%6.4 (SMD 0.196, 8
  çalışma; alt vücutta sadece eğilim, üst vücutta anlamsız). RPE ve 24/48 saat kas ağrısı azalabilir. Dayanıklılıkta
  (TTE/TTC) etki yok. Doz: sitrülin malat 6–8 g ya da L-sitrülin 3–4 g, egzersizden ~40–60 dk önce. Malat etiketi
  yanıltabilir: "2:1" yazan 8 g ürün analizde 1.11:1 çıktı (~4.2 g sitrülin). Sonucu boş çıkan çalışmalar da var.
  [Trexler 2019] https://doi.org/10.1007/s40279-019-01091-z · [Vårvik 2021] https://doi.org/10.1123/ijsnem.2020-0295 ·
  [Rhim 2020] https://doi.org/10.1016/j.jshs.2020.02.003 · [Harnden 2023] https://doi.org/10.1080/15502783.2023.2209056 ·
  [Chappell 2018] https://doi.org/10.1186/s12970-018-0245-8

## Kan değerleri (sadece bilgilendirme, tanı değil)

- **Ferritin ve demir:** Sporcularda demir eksikliği yaygın ve performansı düşürebiliyor. Literatürde düşük ferritin, demir depolarının azaldığının göstergesi olarak kullanılıyor. Düşük değerde doktora yönlendir; takviye ve doz önerme.
  [Sim 2019] https://doi.org/10.1007/s00421-019-04157-y
- **D vitamini:** Sporcularda yetersizlik yaygın; kas işlevi ve kemik sağlığıyla ilişkili. Düzeltme doktor kontrolünde.
  [Owens 2018] https://doi.org/10.1007/s40279-017-0841-9
- **Testosteron ve yağ oranı:** Obezite erkeklerde düşük testosteronla ilişkili; kilo kaybı düzeltebiliyor.
  [Corona 2013] https://doi.org/10.1530/eje-12-0955
- Referans aralığı dışındaki **her** değerde: "Bunu doktorunla konuş." Kan değerine göre program ya da diyet reçetesi yazma.

## Güvenlik taraması

Form, PAR-Q+'tan esinlenen tarama sorularıyla başlar (sorular birebir kopyalanmadı).
Resmi form ve açıklaması: https://eparmedx.com . "Evet" yanıtı varsa: değerlendirme yapılır ama önce hekim onayı önerilir, program temkinli kurulur, yoğun ve tükenişe yakın çalışma önerilmez.

## Kanıtın sınırları (dürüst ol)

- **"CNS yorgunluğu":** Yorgunluk gerçek, ama hepsini merkezi sinir sistemine bağlayan açıklama bilimsel olarak abartılı. Ölçülebilir göstergeleri kullan: performans düşüşü, RIR eğilimi, uyku, isteksizlik, ağrı.
- **Vücut tipine özel programlar** (men's physique, klasik fizik, strongman): Farklar büyük ölçüde hangi kaslara öncelik verildiği, yağ oranı ve beceri/spor gereksinimleri. "Bilimsel olarak kanıtlanmış men's physique programı" gibi iddiada bulunma; genel ilkeleri hedefe göre önceliklendir.
- **Tahmini 1RM** (`kg × (1 + (tekrar + RIR) / 30)`) yaklaşık bir değerdir, eğilim için kullan.
- Bireysel farklar büyük: aralıklar başlangıç noktasıdır, kullanıcının 4–8 haftalık verisine göre ayarla.

export interface NearbyPlace {
  slug: string;
  name: string;
  area: string;
  address: string;
  tagline: string;
  about: string;
  operator: string;
  hours: string;
  fee: string;
  access: string;
  route: string[];
  photoTip: string;
  note: string;
  faq: [string, string];
  image: string;
  imageAlt: string;
  photoSource: string;
  sources: string[];
}

export const nearbyPlaces: NearbyPlace[] = [
  {
    slug: "bandai-bridge",
    name: "萬代橋",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代〜下大川前通",
    tagline: "六つのアーチを、川辺と橋上から",
    about: "1929年に完成した三代目の萬代橋。御影石で化粧張りした六連アーチが信濃川を渡り、国の重要文化財に指定されています。",
    operator: "国土交通省 北陸地方整備局 新潟国道事務所",
    hours: "歩道を通行可",
    fee: "通行無料",
    access: "新潟駅の万代広場から万代シテイ方面へ進み、信濃川に出ます。",
    route: [
      "万代側の橋詰でアーチを眺める",
      "歩道を渡って石張りと欄干を見る",
      "古町側の川岸から橋の全景を振り返る"
    ],
    photoTip: "川岸から低い目線で六連アーチを並べると、橋上からは見えない構造が写ります。",
    note: "歩道では自転車とすれ違うため、撮影は通行の余裕がある場所で。",
    faq: [
      "橋の形を一枚に収めるには？",
      "橋上より、少し離れた川岸から横の姿を狙います。"
    ],
    image: "/images/bandai-bridge.webp",
    imageAlt: "信濃川に架かる萬代橋",
    photoSource: "https://commons.wikimedia.org/wiki/File:Bandaibashi-Bridge-01.JPG",
    sources: [
      "https://www.hrr.mlit.go.jp/niikoku/bandaibridge/kanri.html",
      "https://www.nvcb.or.jp/spot/detail_1124.html"
    ]
  },
  {
    slug: "toki-messe-observatory",
    name: "Befcoばかうけ展望室（朱鷺メッセ）",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代島5-1 万代島ビル31階",
    tagline: "市場のあとに、港を31階から見渡す",
    about: "朱鷺メッセにある展望室は地上約125メートル。川を渡る橋の連なりと新潟港、市街地の位置関係が窓ごとに見えてきます。",
    operator: "ホテル朱鷺メッセ株式会社（展望室の指定管理者）",
    hours: "通常8:00〜22:00（最終入場21:30）。催事日は短縮の場合あり",
    fee: "展望室は入場無料",
    access: "ピアBandaiから港沿いに朱鷺メッセへ。バスは「朱鷺メッセ」下車。万代島ビルから展望室へ上がります。",
    route: [
      "万代島ビルの案内で31階へ",
      "信濃川側の窓で萬代橋を探す",
      "港側へ回り、開けた水面と船の航路を眺める"
    ],
    photoTip: "日没前後は信濃川側で橋の灯りがつく時間を狙えます。窓の反射にはレンズを近づけて対応します。",
    note: "催事の日は会議場入口と展望室へ向かう動線を、館内案内で見分けてください。",
    faq: [
      "佐渡はどの窓から探す？",
      "日本海側の窓で沖を見渡します。遠景がかすむ日は川と市街地の眺めを楽しめます。"
    ],
    image: "/images/niigata-city-night.webp",
    imageAlt: "展望室から望む新潟市の夜景",
    photoSource: "https://commons.wikimedia.org/wiki/File:Niigata_city_night_view.jpg",
    sources: [
      "https://www.hotelnikkoniigata.jp/observatory/guide.php",
      "https://www.pref.niigata.lg.jp/site/kowanshinko/1314824466716.html"
    ]
  },
  {
    slug: "minatopia",
    name: "新潟市歴史博物館みなとぴあ",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区柳島町2丁目10",
    tagline: "信濃川と開港の歴史を、川辺の建物でたどる",
    about: "みなとぴあの本館は二代目の新潟市庁舎をモデルにした建物。敷地に旧税関庁舎と移築された旧銀行が並び、港町の仕事と街並みを建築から読み取れます。",
    operator: "公益財団法人新潟市芸術文化振興財団（指定管理）",
    hours: "本館は空調工事のため2027年6月末まで休館予定。屋外・別棟の公開案内は公式サイトへ",
    fee: "屋外芝生広場・旧税関庁舎・旧第四銀行住吉町支店は入場無料",
    access: "新潟市観光循環バス「歴史博物館前」下車。ピアBandai側から歩く場合は柳都大橋で信濃川を渡ります。",
    route: [
      "川側で本館正面を眺める",
      "旧税関庁舎の外観を見る",
      "旧銀行と石庫の周辺を巡る"
    ],
    photoTip: "芝生側から本館を撮ると、中央の塔と左右対称の正面が一枚に収まります。",
    note: "本館が工事中のため、館内展示を目当てにする場合は再開案内を確認してください。",
    faq: [
      "本館休館中は何を見る？",
      "公開状況を確かめ、屋外広場と旧税関・旧銀行など歴史建築を中心に回れます。"
    ],
    image: "https://enjoyniigata.com/image/rendering/attraction_image/185736/trim.1680/3/2?v=039f964c02abcb34b41cfb6a8514c5fdea1be650",
    imageAlt: "新潟市歴史博物館みなとぴあの見どころ、信濃川沿いの博物館本館",
    photoSource: "https://enjoyniigata.com/cn/spot/5609",
    sources: [
      "https://www.nchm.jp/",
      "https://www.nchm.jp/?page_id=246",
      "https://www.nchm.jp/?page_id=258"
    ]
  },
  {
    slug: "ozawa-residence",
    name: "新潟市文化財 旧小澤家住宅",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区上大川前通12番町2733",
    tagline: "北前船の商家を、店と住まいの両方から",
    about: "米穀商や廻船業を営んだ小澤家の店舗兼住宅。主屋に加えて座敷や土蔵が残り、港の商いが町家の間取りに表れています。",
    operator: "公益財団法人新潟市芸術文化振興財団（指定管理）",
    hours: "9:30〜17:00。月曜休館が基本",
    fee: "一般260円、小中学生130円",
    access: "観光循環バス「旧小澤家住宅入口」下車、徒歩約1分。",
    route: [
      "通り側から町家の間口を見る",
      "主屋と座敷を見比べる",
      "公開されている範囲で蔵の並びをたどる"
    ],
    photoTip: "通り側から、屋根と入口の低い水平線を入れて町家の間口を写します。",
    note: "建物の公開範囲と館内撮影は受付の案内に従います。",
    faq: [
      "みなとぴあと一緒に回れる？",
      "同じ川側の港町エリアです。館の案内ではみなとぴあ駐車場から徒歩約12分です。"
    ],
    image: "https://view.japan-web-magazine.com/wp-content/uploads/2023/05/ozawake-jutaku-niigata-japan-1536x1024.jpg",
    imageAlt: "旧小澤家住宅の座敷",
    photoSource: "https://view.japan-web-magazine.com/ozawake-jutaku-niigata-japan",
    sources: [
      "https://www.nchm.jp/ozawake/?page_id=35",
      "https://www.nchm.jp/ozawake/?page_id=39"
    ]
  },
  {
    slug: "nuttari-terrace",
    name: "沼垂テラス商店街",
    area: "沼垂・発酵の町",
    address: "新潟県新潟市中央区沼垂東3丁目5番",
    tagline: "長屋の元市場で、工房と小さな店を巡る",
    about: "古い市場の長屋を改修した商店街。ベーカリーや喫茶店、ガラスや陶芸の工房が並び、店ごとの間口に市場時代の面影が残ります。",
    operator: "株式会社テラスオフィス（商店街の運営）",
    hours: "営業日・営業時間は各店舗ごと",
    fee: "散策無料。飲食・買い物・体験は別料金",
    access: "バス「沼垂四ツ角」から徒歩約2分。商店街専用駐車場はありません。",
    route: [
      "通りの端から長屋の連なりを眺める",
      "開いている工房や物販店を巡る",
      "喫茶かベーカリーで一息つく"
    ],
    photoTip: "通りの端から軒の高さをそろえて撮ると、長屋の長さが伝わります。",
    note: "工房の体験と飲食店の営業日は別々に確認してから向かうと効率的です。",
    faq: [
      "朝市の日以外でも歩ける？",
      "通常日も通りを散策できます。買い物を目当てにするなら、店ごとの営業日を先に確認します。"
    ],
    image: "https://www.andkomachi.com/_next/image?q=75&url=https%3A%2F%2Fstorage.googleapis.com%2Fand-komachi_bucket%2Fwsdb%2Fdb%2F%E3%81%8A%E3%81%A7%E3%81%8B%E3%81%91DB%2F%E6%96%B0%E6%BD%9F%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%2F%E6%B2%BC%E5%9E%82%E6%9D%B1_%E6%B2%BC%E5%9E%82%E3%83%86%E3%83%A9%E3%82%B9%E5%95%86%E5%BA%97%E8%A1%97%2Fk250525%E6%B2%BC%E5%9E%82%E3%83%86%E3%83%A9%E3%82%B9%E5%95%86%E5%BA%97%E8%A1%97-%E8%A1%97%E4%B8%A6%E3%81%BF2%E3%80%90%E5%85%88%E6%96%B9%E6%94%AF%E7%B5%A6%E3%80%91_m.jpg&w=1200",
    imageAlt: "沼垂テラス商店街の見どころ、商店街の長屋",
    photoSource: "https://www.andkomachi.com/spot/outing/132059",
    sources: [
      "https://nuttari.jp/access/",
      "https://nuttari.jp/about/",
      "https://www.nvcb.or.jp/spot/detail_1069.html"
    ]
  },
  {
    slug: "imayotsukasa-brewery",
    name: "今代司酒造",
    area: "沼垂・発酵の町",
    address: "新潟県新潟市中央区鏡が岡1-1",
    tagline: "新潟駅の東で、酒蔵の造りを知る",
    about: "沼垂に蔵を構える今代司酒造。見学では酒造りの工程を追い、売店では蔵の銘柄や新潟土産を選べます。",
    operator: "今代司酒造株式会社",
    hours: "蔵見学は公式の開始時刻・予約枠を参照",
    fee: "見学プラン・試飲の料金は公式案内へ",
    access: "新潟駅から沼垂方面へ。バスは「沼垂白山」下車。",
    route: [
      "蔵の玄関で見学受付へ",
      "案内の順に仕込みの工程をたどる",
      "売店で銘柄の特徴を比べる"
    ],
    photoTip: "入口の木の看板と蔵の正面を一緒に入れると、到着の記録になります。",
    note: "試飲する場合は車を運転せず、見学の予約と集合時刻を先に確認します。",
    faq: [
      "ピアBandaiの前と後、どちらに行く？",
      "蔵の見学開始時刻を先に押さえ、その前後に市場での食事を組み込むと動きやすくなります。"
    ],
    image: "https://hanahana01.com/wp-content/uploads/2017/12/DSC03231.jpg",
    imageAlt: "今代司酒造の見どころ、酒蔵の入口",
    photoSource: "https://hanahana01.com/travel/imayotukasa/",
    sources: [
      "https://imayotsukasa.co.jp/access/",
      "https://imayotsukasa.co.jp/company/"
    ]
  },
  {
    slug: "minemura-miso",
    name: "峰村醸造",
    area: "沼垂・発酵の町",
    address: "新潟県新潟市中央区明石2-3-44",
    tagline: "味噌蔵に残る土蔵と、新潟の発酵を訪ねる",
    about: "1905年創業の味噌蔵。曳家で残した時代の異なる二つの土蔵を活かし、味噌を軸にした新潟の食文化に触れられます。",
    operator: "峰村醸造",
    hours: "直売店と味噌蔵見学の日程はそれぞれ公式案内へ",
    fee: "買い物・見学プランに応じた料金",
    access: "新潟駅万代広場から明石方面へ。今代司酒造や沼垂の街歩きと組み合わせられます。",
    route: [
      "直売店の入口で蔵の外観を見る",
      "予約した場合は案内付きで味噌蔵へ",
      "売店で味噌や発酵食品を選ぶ"
    ],
    photoTip: "土蔵を撮るなら塗り壁と入口の対比が見える通り側から。",
    note: "見学の集合場所と予約条件は直売店の営業案内と分けて確認します。",
    faq: [
      "見学を予約しなくても寄れる？",
      "直売店の営業日に合わせれば、買い物を中心に立ち寄れます。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/articleDetail/0000/0710/710_1_l.jpg",
    imageAlt: "峰村醸造の見どころ、土蔵と店舗",
    photoSource: "https://www.nvcb.or.jp/feature/minemura",
    sources: [
      "https://www.nvcb.or.jp/spot/detail_1109.html",
      "https://www.pref.niigata.lg.jp/kyouryokuten/nck14.html"
    ]
  },
  {
    slug: "saito-villa",
    name: "旧齋藤家別邸",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区西大畑町576",
    tagline: "座敷から眺める、砂丘に造られた名勝庭園",
    about: "豪商の齋藤喜十郎が1918年に建てた別邸。砂丘の高低差を生かした庭園と、それを見るための座敷がひと続きに設計されています。",
    operator: "旧齋藤家別邸運営グループ（指定管理）",
    hours: "9:30開館。4〜9月は18:00、10〜3月は17:00閉館。月曜休館が基本",
    fee: "観覧有料。区分別料金は公式の観覧料案内へ",
    access: "観光循環バス「北方文化博物館新潟分館前（入口）」から徒歩約2分。",
    route: [
      "玄関で庭園の見学範囲を確認",
      "座敷に座り庭を正面から見る",
      "公開中の庭路から建物との高低差を眺める"
    ],
    photoTip: "座敷の柱や鴨居を画面の縁に入れて、庭園を額縁のように撮ります。",
    note: "庭路の公開範囲は当日の案内に従い、建物内では通路を空けて鑑賞します。",
    faq: [
      "雨の日も庭を楽しめる？",
      "座敷から庭を見渡せます。屋外の見学範囲は当日の案内に従います。"
    ],
    image: "https://www.japan47go.travel/_next/image?q=75&url=https%3A%2F%2Fjapan47go.g.kuroco-img.app%2Fv%3D1773835854%2Ffiles%2Ftopics%2F28319_ext_6_4.jpg&w=1536",
    imageAlt: "旧齋藤家別邸の見どころ、庭園の紅葉",
    photoSource: "https://www.japan47go.travel/ja/detail/b7cd96cb-c066-47fe-8554-b1ed271bf159",
    sources: [
      "https://saitouke.jp/shisetsu/fee/",
      "https://www.city.niigata.lg.jp/chuo/torikumi/shitei/ichiran/c_chiiki/saitou-tei.html",
      "https://niigata-kankou.or.jp/spot/detail_10838.html"
    ]
  },
  {
    slug: "northern-culture-museum-annex",
    name: "北方文化博物館新潟分館",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区南浜通2-562",
    tagline: "南浜通に残る、伊藤家の新潟別邸",
    about: "1895年に清水常作の別宅として建てられ、後に伊藤家の別邸となった建物。座敷と庭の距離が近く、同じ西大畑でも旧齋藤家別邸とは異なる邸宅の表情が見られます。",
    operator: "公益財団法人北方文化博物館",
    hours: "9:30〜17:00。開館日は施設案内へ",
    fee: "入館有料",
    access: "バス「北方文化博物館分館前」下車。南浜通の新潟分館を目的地にします。",
    route: [
      "南浜通から入口へ",
      "公開されている座敷から庭を見る",
      "旧齋藤家別邸方面へ歩く"
    ],
    photoTip: "座敷から庭木と縁側の水平線を一緒に写すと、家と庭の近さが分かります。",
    note: "江南区沢海の本館と別の所在地です。地図では新潟分館を指定してください。",
    faq: [
      "本館と同じ場所？",
      "こちらは中央区南浜通の分館です。江南区沢海にある本館へは別の移動が必要です。"
    ],
    image: "https://stat.ameba.jp/user_images/20180806/15/cabowabo0515/9c/d8/j/o1620108014242642453.jpg",
    imageAlt: "北方文化博物館新潟分館の見どころ、新潟分館の建物",
    photoSource: "https://ameblo.jp/cabowabo0515/entry-12396009896.html",
    sources: [
      "https://www.nvcb.or.jp/spot/detail_1294.html",
      "https://niigata-kankou.or.jp/spot/detail_5608.html"
    ]
  },
  {
    slug: "sakyukan",
    name: "砂丘館",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区西大畑町5218-1",
    tagline: "日銀の旧役宅に入って、和室と蔵を巡る",
    about: "1933年に建てられた日本銀行新潟支店長の旧役宅。和室と洋間が同居し、蔵などでは展示や公演が開かれます。",
    operator: "新潟絵屋・新潟ビルサービス特定共同企業体（指定管理）",
    hours: "開館日・催事は公式の利用案内へ",
    fee: "建物・庭園の見学無料。催事は別料金の場合あり",
    access: "観光循環バス「西大畑坂上（砂丘館入口）」から坂の住宅地へ。",
    route: [
      "門から住宅棟の玄関へ",
      "洋間と和室の造りを見比べる",
      "催事があれば蔵ギャラリーへ"
    ],
    photoTip: "入口側の垣根と門を一緒に入れると、西大畑の住宅街に溶け込む外観を残せます。",
    note: "公演や貸室の使用中は公開範囲が変わるため、当日の展示案内に従います。",
    faq: [
      "建物だけ見学できる？",
      "見学は無料です。企画のチケットと建物の見学は分けて確認できます。"
    ],
    image: "https://garden-guide.jp/photo/sakyukan/sakyukan00.jpg",
    imageAlt: "砂丘館の見どころ、旧役宅の入口",
    photoSource: "https://garden-guide.jp/spot.php?i=sakyukan",
    sources: [
      "https://www.sakyukan.jp/",
      "https://www.4894.call.city.niigata.jp/Faq/B0149204"
    ]
  },
  {
    slug: "niigata-city-art-museum",
    name: "新潟市美術館",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区西大畑町5191-9",
    tagline: "西大畑で、企画展と前川建築を楽しむ",
    about: "前川國男が設計した市立美術館。展示室で作品を鑑賞したあとは、低く伸びる建物の形を西大畑公園側から眺められます。",
    operator: "新潟市（設置）",
    hours: "9:30〜17:00。月曜休館が基本",
    fee: "コレクション展一般260円。企画展は展覧会ごと",
    access: "観光循環バス「北方文化博物館新潟分館前」から西大畑公園方面へ。",
    route: [
      "公園側から美術館の外観を見る",
      "受付で企画展とコレクション展を選ぶ",
      "鑑賞後は西大畑の邸宅街へ歩く"
    ],
    photoTip: "公園側から屋根の水平線と前庭を広く入れると、建物と街の関係が伝わります。",
    note: "展示室ごとの撮影表示を確認し、作品の前では立ち止まる人の動線を空けます。",
    faq: [
      "見たい展示だけ入れる？",
      "企画展とコレクション展の料金は別に案内されています。受付で行きたい展示を伝えます。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2022/06/ca885c788725210386413a502b6f7902-760x507.jpg",
    imageAlt: "新潟市美術館の見どころ、美術館の外観",
    photoSource: "https://tjniigata.jp/outing/202207rururu/",
    sources: [
      "https://www.ncam.jp/usage-2/",
      "https://niigata-kankou.or.jp/spot/detail_12554.html"
    ]
  },
  {
    slug: "hakusan-park",
    name: "白山公園",
    area: "白山・文化施設",
    address: "新潟県新潟市中央区一番堀通町1-2",
    tagline: "池の庭から空中回廊を通って信濃川へ",
    about: "1873年に開設された初期の都市公園の一つ。池と築山の回遊式庭園から、文化施設を結ぶ空中回廊を経て信濃川へ歩けます。",
    operator: "新潟市中央区役所 建設課（公園の維持管理窓口）",
    hours: "屋外の公園。園内施設は個別の開館日",
    fee: "公園の散策無料。駐車場は有料",
    access: "観光循環バス「白山公園前」下車。白山神社側から池の庭へ入れます。",
    route: [
      "池と築山の周りを一周",
      "りゅーとぴあ側の空中回廊へ進む",
      "川側へ下りて信濃川沿いへ"
    ],
    photoTip: "池越しに植栽と水面を重ねると、回遊式庭園の奥行きが写ります。",
    note: "雨天は段差や濡れた石に注意し、池縁では子どもと一緒に歩きます。",
    faq: [
      "神社も同じ入口から回れる？",
      "公園と神社は隣接します。庭園散歩と参拝を続けて組めます。"
    ],
    image: "https://oniwa.garden/wp-content/img/15_niigata/2111_niigata_hakusan/01.jpeg",
    imageAlt: "白山公園の池と回遊式庭園",
    photoSource: "https://oniwa.garden/hakusan-park-%E7%99%BD%E5%B1%B1%E5%85%AC%E5%9C%92/",
    sources: [
      "https://www.city.niigata.lg.jp/chuo/shisetsu/yoka/leisure/hakusan.html",
      "https://niigata-kankou.or.jp/spot/detail_16002.html"
    ]
  },
  {
    slug: "hakusan-shrine",
    name: "新潟総鎮守 白山神社",
    area: "白山・文化施設",
    address: "新潟県新潟市中央区一番堀通町1-1",
    tagline: "古町の先で、新潟総鎮守に参拝する",
    about: "新潟の総鎮守として親しまれる白山神社。古町通から鳥居へ向かう流れと、隣に続く白山公園の庭を一度の散策で楽しめます。",
    operator: "白山神社（社務所）",
    hours: "開門時間・授与所の受付は神社公式案内へ",
    fee: "境内の参拝無料。ご祈祷・授与品は神社の案内へ",
    access: "新潟駅から観光循環バス「白山公園前」下車、徒歩約1分。",
    route: [
      "鳥居をくぐって参道へ",
      "拝殿で参拝する",
      "隣の白山公園へ歩く"
    ],
    photoTip: "鳥居の外側から参道の中心線を狙うと、参拝の流れを邪魔せず構図を取れます。",
    note: "参拝の順番を優先し、祭事やご祈祷の際は境内の撮影案内に従います。",
    faq: [
      "古町の散策とどうつなぐ？",
      "上古町の通りを白山側へ歩くと鳥居へ出ます。庭園まで巡るなら参拝後に白山公園へ。"
    ],
    image: "https://cdn.4travel.jp/img/thumbnails/imk/travelogue_pict/88/47/62/650x_88476213.jpg?updated_at=1764097941",
    imageAlt: "新潟総鎮守 白山神社の見どころ、神社の拝殿",
    photoSource: "https://4travel.jp/travelogue/12018869",
    sources: [
      "https://www.niigatahakusanjinja.or.jp/access/location.html",
      "https://www.niigatahakusanjinja.or.jp/access/public.html"
    ]
  },
  {
    slug: "ryutopia",
    name: "りゅーとぴあ 新潟市民芸術文化会館",
    area: "白山・文化施設",
    address: "新潟県新潟市中央区一番堀通町3-2",
    tagline: "庭園と川に囲まれた舞台芸術の会館",
    about: "コンサートホール、劇場、能楽堂を備える新潟市の舞台芸術施設。白山公園の回廊と合わせると、開演前に川辺にも足を延ばせます。",
    operator: "公益財団法人新潟市芸術文化振興財団",
    hours: "9:00〜22:00。休館日・開演は公演案内へ",
    fee: "チケット・貸館料金は公演や施設ごと",
    access: "新潟駅から萬代橋ラインで「市役所前」下車、徒歩約5分。",
    route: [
      "一番堀通町から正面入口へ",
      "案内板でホールや能楽堂への動線を確認",
      "時間があれば公園の空中回廊へ"
    ],
    photoTip: "白山公園側から建物の曲線と回廊を重ねます。",
    note: "開演時刻に加え開場時刻も確認します。公演中の撮影は各公演の規則に従ってください。",
    faq: [
      "公演名が同じでも入口は変わる？",
      "チケット記載の会場名を確認し、館内案内でホール・劇場・能楽堂を見分けます。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/spot/0001/0060/10060_1_l.jpg",
    imageAlt: "りゅーとぴあの外観",
    photoSource: "https://www.nvcb.or.jp/n-csc/post/culturalfacilities/detail_10060.html",
    sources: [
      "https://www.ryutopia.or.jp/information/calendar/",
      "https://www.ryutopia.or.jp/traffic/access/"
    ]
  },
  {
    slug: "enkikan",
    name: "燕喜館",
    area: "白山・文化施設",
    address: "新潟県新潟市中央区一番堀通町1-2 白山公園内",
    tagline: "蓮池のそばで、商家の座敷と茶室を見る",
    about: "明治期の齋藤家邸宅の一部を白山公園へ移築再建した建物。奥座敷の長い部材や、池の方へ開く室内の眺めが見どころです。",
    operator: "株式会社新潟ビルサービス（指定管理）",
    hours: "見学9:00〜17:00。第1・第3月曜が休館の基本",
    fee: "一般見学無料。貸室・喫茶は有料",
    access: "バス「市役所前」から徒歩約3分。車は白山公園駐車場Aが入口に近いです。",
    route: [
      "公園の案内から燕喜館へ",
      "空いている公開座敷を見学",
      "蓮池のそばへ戻り建物を振り返る"
    ],
    photoTip: "池側から軒と水辺を同じ画面に入れて、庭園との位置関係を写します。",
    note: "貸室として使用中の部屋には入れません。受付で見学できる部屋を確認します。",
    faq: [
      "旧齋藤家別邸と同じ建物？",
      "燕喜館は白山公園内に移築された邸宅の一部です。別邸は西大畑町にあります。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/spot/0000/1022/1022_1_l.jpg",
    imageAlt: "燕喜館の見どころ、庭に面した茶室",
    photoSource: "https://www.nvcb.or.jp/spot/detail_1022.html",
    sources: [
      "https://www.city.niigata.lg.jp/chuo/shisetsu/yoka/bunka/enkikan.html",
      "https://www.city.niigata.lg.jp/chuo/torikumi/shitei/ichiran/c_kensetsu/enkikan.html"
    ]
  },
  {
    slug: "manga-house",
    name: "新潟市マンガの家",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区古町通6番町971-7",
    tagline: "古町で新潟ゆかりのマンガと出会う",
    about: "古町通6番町にあるマンガの展示・体験施設。作品や作家に触れ、開かれている体験企画も街歩きに組み合わせられます。",
    operator: "にいがたアニメ・マンガプロジェクト共同体（指定管理）",
    hours: "11:00〜19:00。水曜休館が基本",
    fee: "入館無料",
    access: "古町通6番町のアーケードを歩き、マンガの家の入口を探します。",
    route: [
      "入口で展示と体験日程を見る",
      "作品展示や閲覧コーナーを回る",
      "アーケードから上古町へ散策を続ける"
    ],
    photoTip: "アーケードの通りから、入口のサインを入れた外観写真を撮れます。",
    note: "体験の定員と受付時刻は当日の案内を確認します。",
    faq: [
      "マンガ・アニメ情報館に行くには？",
      "情報館は川の反対側、万代シテイBP2です。マンガの家は古町通6番町にあります。"
    ],
    image: "https://lumiarch.ntt-east.co.jp/assets/uploads/2025/06/animation_17.jpg",
    imageAlt: "新潟市マンガの家の見どころ、古町の施設入口",
    photoSource: "https://lumiarch.ntt-east.co.jp/articles/202506_animation/",
    sources: [
      "https://house.nmam.jp/guide/"
    ]
  },
  {
    slug: "manga-anime-museum",
    name: "新潟市マンガ・アニメ情報館",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区八千代2-5-7 万代シテイBP2 1階",
    tagline: "万代でマンガとアニメができるまでを知る",
    about: "万代シテイBP2にある情報館。新潟ゆかりの作家の紹介や制作工程の展示、声優体験などを通して作品の裏側を楽しめます。",
    operator: "にいがたアニメ・マンガプロジェクト共同体（指定管理）",
    hours: "常設展と企画展の公開日は公式利用案内へ",
    fee: "入館有料。常設展と企画展の区分は利用案内へ",
    access: "新潟駅の万代側から八千代方面へ。万代シテイBP2の1階に入ります。",
    route: [
      "BP2の1階で入口を探す",
      "新潟ゆかりの作家と制作工程の展示を見る",
      "開催中なら企画展や体験を回る"
    ],
    photoTip: "入館の記録は入口サインを入れて。展示室内は撮影できる区画の表示を確認します。",
    note: "企画展の入場条件と常設展の料金を別々に確認すると予定を組みやすくなります。",
    faq: [
      "雨の日に回れる？",
      "館内展示が中心です。屋外移動を短くするなら、万代シテイ内の買い物と組み合わせます。"
    ],
    image: "https://assets.st-note.com/img/1675218721081-z7G6IH91EM.jpg?fit=bounds&height=2000&quality=85&width=2000",
    imageAlt: "新潟市マンガ・アニメ情報館の見どころ、万代の施設入口",
    photoSource: "https://note.com/shogo_ikeda/n/n4722b5583f07",
    sources: [
      "https://museum.nmam.jp/guide/",
      "https://www.nvcb.or.jp/spot/detail_1154.html"
    ]
  },
  {
    slug: "ninjo-yokocho",
    name: "にいがた人情横丁",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区東堀前通6番町423 本町中央市場",
    tagline: "古町のそばで、細い市場通りを歩く",
    about: "1951年に開設された本町中央市場の通り。鮮魚や乾物、飲食店が並び、途中の白龍大権現が市場の暮らしを伝えます。",
    operator: "本町中央市場（通りの案内窓口）",
    hours: "営業日・時間は店ごと",
    fee: "通りの散策無料。飲食や買い物は別料金",
    access: "萬代橋を古町側へ渡り、本町の新津屋小路へ進みます。",
    route: [
      "新津屋小路の通り口から入る",
      "乾物や食料品を扱う店の並びを見る",
      "白龍大権現のそばを通り抜ける"
    ],
    photoTip: "横丁の端から看板と軒の並びを入れると、通りの幅が伝わります。",
    note: "食材の品揃えを目当てにするなら、訪問予定の店舗の営業を先に確認します。",
    faq: [
      "ピアBandaiと両方回る意味は？",
      "港の食の拠点と、古町側の昔ながらの市場通りを比べられます。萬代橋を間に入れると歩きやすいです。"
    ],
    image: "https://jl-db.nfaj.go.jp/assets/images/202304/x/78bf7b3e91fa5d615bcbfc80275001fa.jpg",
    imageAlt: "にいがた人情横丁の見どころ、横丁の店並び",
    photoSource: "https://jl-db.nfaj.go.jp/location/150300654/",
    sources: [
      "https://www.ninjo-yokocho.com/?page_id=37",
      "https://niigata-kankou.or.jp/location/site/44104"
    ]
  },
  {
    slug: "kamifurumachi",
    name: "上古町商店街",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区古町通1〜4番町周辺",
    tagline: "白山神社へ続く古町通で、小さな店を見つける",
    about: "白山神社に近い古町通の商店街。軒を連ねる老舗、カフェ、古着店や雑貨店をのぞきながら、白山側から古町の中心へ歩けます。",
    operator: "上古町商店街（商店街案内）",
    hours: "各店舗ごとの営業",
    fee: "散策無料。買い物・飲食は別料金",
    access: "観光循環バス「白山公園前」から白山神社側を経て古町通へ。",
    route: [
      "白山側のアーケード入口へ",
      "店先を眺めながら古町通を進む",
      "時間があれば脇道の喫茶や物販店へ"
    ],
    photoTip: "アーケードと店の看板を外から一緒に収めると、通りの雰囲気が出ます。",
    note: "店舗の営業時間は揃っていないので、目当ての店の営業日を先に見ます。",
    faq: [
      "どちら側から歩くと分かりやすい？",
      "白山神社を先に見てから古町通へ出ると、古町の中心方向へまっすぐ歩けます。"
    ],
    image: "https://static.gltjp.com/glt/data/article/11000/10758/20161111_014726_870083b3_w1920.webp",
    imageAlt: "上古町商店街の見どころ、アーケードの街並み",
    photoSource: "https://www.gltjp.com/en/article/item/10758/",
    sources: [
      "https://kamifuru.official.ec/p/00002",
      "https://www.nvcb.or.jp/course/detail_21.html"
    ]
  },
  {
    slug: "mediaship-sora",
    name: "そらの広場（新潟日報メディアシップ）",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代3-1-1 新潟日報メディアシップ20階",
    tagline: "萬代橋のそばの高層階で、街の方角をつかむ",
    about: "メディアシップの20階にある展望フロア。萬代橋と古町側、港へ続く川の向きをまとめて見渡せます。",
    operator: "株式会社新潟日報社（メディアシップ）",
    hours: "開館・貸切日程は施設案内へ",
    fee: "展望フロア入場無料",
    access: "萬代橋の万代側から万代3丁目のメディアシップへ。館内で20階を目指します。",
    route: [
      "万代側からメディアシップへ",
      "20階で川に架かる橋を探す",
      "地上へ戻って萬代橋を渡る"
    ],
    photoTip: "川側の窓から橋と対岸を同時に入れると、古町と万代の位置が分かる写真になります。",
    note: "撮影は窓際の通路を空け、イベント設営がある場所には入らないようにします。",
    faq: [
      "朱鷺メッセの展望室とどう選ぶ？",
      "萬代橋と中心街を近くに見たいならこちら。港の先まで見渡すなら万代島の展望室を選びます。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/articleDetail/0000/2903/2903_1_l.jpg",
    imageAlt: "そらの広場（新潟日報メディアシップ）の見どころ、20階の展望フロア",
    photoSource: "https://www.nvcb.or.jp/feature/yakei",
    sources: [
      "https://niigata-mediaship.jp/access",
      "https://www.nvcb.or.jp/feature/yakei"
    ]
  },
  {
    slug: "marinepia-nihonkai",
    name: "新潟市水族館マリンピア日本海",
    area: "日本海・港の河口",
    address: "新潟県新潟市中央区西船見町5932-445",
    tagline: "日本海の魚を見上げ、信濃川の生きものも知る",
    about: "日本海大水槽を下から見られるトンネルがある市立水族館。新潟周辺の海と淡水の展示を合わせて見ると、水辺の旅に奥行きが出ます。",
    operator: "新潟市（設置）",
    hours: "入館時刻・休館日は水族館の営業案内へ",
    fee: "入館有料。年齢区分・割引は公式案内へ",
    access: "新潟市観光循環バスまたは路線バスで水族館方面へ。停留所と時刻は水族館の交通案内へ。",
    route: [
      "到着後に当日のプログラムを確認",
      "日本海大水槽とトンネルを巡る",
      "淡水の展示へ進む"
    ],
    photoTip: "トンネルでは通路を空け、立ち止まれる場所から頭上の魚を狙います。",
    note: "ショーと展示を回る順番は、到着時に当日の時刻を見て決めます。",
    faq: [
      "子どもと時間が短いときは？",
      "大水槽を軸に、上演時刻が合えばショーを一つ加えます。まず当日の案内を確認します。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2025/04/802d30185265b56ed064eaa5f2f77548-760x428.jpg",
    imageAlt: "マリンピア日本海の日本海大水槽を泳ぐマイワシ",
    photoSource: "https://tjniigata.jp/outing/202505_marinepia/",
    sources: [
      "https://www.marinepia.or.jp/access/",
      "https://www.nvcb.or.jp/spot/detail_1201.html"
    ]
  },
  {
    slug: "hiyoriyama-beach",
    name: "日和山浜海水浴場",
    area: "日本海・港の河口",
    address: "新潟県新潟市中央区西船見町",
    tagline: "港町の背後に広がる砂浜へ",
    about: "新潟島側の日本海に面した海水浴場。砂浜から水平線を見渡せ、古町・港の街歩きとは異なる海側の風景を楽しめます。",
    operator: "新潟市中央区役所 地域課（海水浴場の案内窓口）",
    hours: "遊泳期間と監視時間は市の夏季案内へ",
    fee: "砂浜の散策無料",
    access: "路線バス「横七番町2丁目」から海側へ徒歩約20分。",
    route: [
      "案内された砂浜入口へ",
      "波打ち際から距離を取って海岸を歩く",
      "戻る前にバスの時間を確認する"
    ],
    photoTip: "砂浜の広さを出すには、足元の砂と水平線を一緒に入れます。",
    note: "監視期間外や波が高い日は海に入らず、陸側から景色を楽しんでください。",
    faq: [
      "冬でも海水浴できる？",
      "遊泳は市が案内する監視期間と当日の掲示に従います。冬の訪問は砂浜を眺める散策として計画します。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2023/06/8c2dc12e846c549b7c486feaf4c4b1e2-760x570.jpg",
    imageAlt: "日和山浜海水浴場の砂浜",
    photoSource: "https://tjniigata.jp/special/202307hamabering/",
    sources: [
      "https://www.nvcb.or.jp/spot/detail_1275.html",
      "https://www.nvcb.or.jp/feature/23056"
    ]
  },
  {
    slug: "irifune-minato-tower",
    name: "入船みなとタワー",
    area: "日本海・港の河口",
    address: "新潟県新潟市中央区海辺町1番地3781-1",
    tagline: "信濃川の河口を、トンネルの換気塔から眺める",
    about: "新潟みなとトンネルの左岸側にある換気塔。菱形を組み合わせた塔の上階から、新潟港と日本海を見渡せます。",
    operator: "新潟県 新潟地域振興局 新潟港湾事務所",
    hours: "通常9:00開館。閉館時刻・臨時閉館は県の案内へ",
    fee: "展望室入場無料",
    access: "新潟島側の新潟みなとトンネル入口付近。地図では左岸側の「入船みなとタワー」を指定します。",
    route: [
      "まち側から案内のある入口へ",
      "公開中の展望室で河口と海を眺める",
      "地上へ戻り塔の外形を見上げる"
    ],
    photoTip: "地上では塔の菱形、展望室では河口と防波堤の向きを意識して撮ります。",
    note: "まち側の入口を利用します。海側の制限区域と設備点検による臨時閉館は県の最新案内を確認してください。",
    faq: [
      "対岸の塔に着いたら？",
      "対岸は山の下みなとタワーです。入船側を訪ねる場合は左岸側を目的地に設定します。"
    ],
    image: "https://yakei-world.com/photo/updir0001_l/06021_l.jpg",
    imageAlt: "入船みなとタワーの見どころ、塔の展望室",
    photoSource: "https://yakei-world.com/photo_list.php?page=1&spot=1541",
    sources: [
      "https://www.pref.niigata.lg.jp/site/niigata-kouwan/tower20260330.html",
      "https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356843537987.html",
      "https://www.pref.niigata.lg.jp/site/niigata-kouwan/r7rinjiheikan.html"
    ]
  },
  {
    slug: "sekiyahama-beach",
    name: "関屋浜海水浴場",
    area: "日本海・港の河口",
    address: "新潟県新潟市中央区関屋・松波町側の海岸",
    tagline: "関屋分水路のそばで、日本海と浜茶屋の風景を見る",
    about: "関屋分水路の右岸側に広がる海水浴場。市街地から出やすく、夏は浜茶屋が並ぶ新潟の海辺を楽しめます。",
    operator: "新潟市中央区役所 地域課（海水浴場の案内窓口）",
    hours: "遊泳期間・浜茶屋の営業は当季の案内へ",
    fee: "砂浜の散策無料。浜茶屋の利用は店舗ごと",
    access: "新潟駅方面から路線バス「松波町3丁目」下車、徒歩約5分。",
    route: [
      "松波町側から海岸の入口へ",
      "砂浜から分水路方向の地形を見る",
      "営業中なら浜茶屋で休憩する"
    ],
    photoTip: "陸側から砂浜と水平線を横長に収めると、関屋浜らしい開けた景色が写ります。",
    note: "砂浜の風と波を見て、遊泳の可否は当日の掲示と監視員の案内に従います。",
    faq: [
      "浜茶屋を使うには？",
      "店ごとに営業日や利用条件が違います。利用したい店舗を決め、出発前に営業日を確認します。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2025/04/01_sea-point-NIIGATA-1024x768.jpg",
    imageAlt: "関屋浜でのスタンドアップパドル体験",
    photoSource: "https://tjniigata.jp/outing/202505seapointniigata/",
    sources: [
      "https://www.nvcb.or.jp/spot/detail_1276.html",
      "https://seapoint.info/"
    ]
  },
  {
    slug: "minato-inari",
    name: "湊稲荷神社",
    area: "新潟島・古町",
    address: "新潟県新潟市中央区稲荷町3482",
    tagline: "港の願掛けが伝わる、稲荷町の神社",
    about: "願懸の高麗犬で知られる湊稲荷神社。船の往来で栄えた新潟島の港町で、土地に結び付いた参拝の習わしに触れられます。",
    operator: "湊稲荷神社（社務所）",
    hours: "参拝・授与所は神社の来訪案内へ",
    fee: "参拝無料。授与品は神社の案内へ",
    access: "バス「下島公園前」または「稲荷町」から稲荷町の境内へ。",
    route: [
      "稲荷町の通りから鳥居へ",
      "拝殿で参拝する",
      "願懸の高麗犬の由来を案内で読む"
    ],
    photoTip: "参道脇から鳥居と拝殿を撮ると、参拝者の通り道を確保できます。",
    note: "願掛けの作法や高麗犬の扱いは、境内で示されている手順を優先します。",
    faq: [
      "高麗犬だけ見に行ってもよい？",
      "まず参道から拝殿へ進み、参拝のうえ境内の由来案内を読むと背景が分かります。"
    ],
    image: "https://www.nta.co.jp/akafu/east/district/niigata_shrine/common/images/minatoinari_pixta45550961.jpg",
    imageAlt: "湊稲荷神社の見どころ、神社の入口",
    photoSource: "https://www.nta.co.jp/akafu/east/district/niigata_shrine/",
    sources: [
      "https://www.nvcb.or.jp/spot/detail_1135.html",
      "https://niigata-kankou.or.jp/spot/detail_14468.html"
    ]
  },
  {
    slug: "tenjuen",
    name: "新潟市天寿園",
    area: "鳥屋野潟・親子で寄れる場所",
    address: "新潟県新潟市中央区清五郎633-8",
    tagline: "中国庭園と日本庭園を、同じ散歩で見比べる",
    about: "天寿園には池と建築が見せ場になる中国庭園と、石や植栽を巡る日本庭園があります。それぞれの水辺のつくり方に注目すると違いが際立ちます。",
    operator: "新潟市開発公社・天苑共同事業体（指定管理）",
    hours: "庭園9:00〜17:00が基本。夏季延長と休園日は公式案内へ",
    fee: "庭園の入園無料。貸室は別料金",
    access: "清五郎の天寿園へ。バス利用時は公式アクセスで停留所を確認し、いくとぴあ食花方面からも回れます。",
    route: [
      "入口で二つの庭園の位置を確認",
      "中国庭園で建物と水面を見る",
      "日本庭園で石組と植栽を見比べる"
    ],
    photoTip: "中国庭園では池越しに建物を入れ、日本庭園では石と植栽を近い目線で撮り分けます。",
    note: "貸室や催事と重なる日は公開部分の案内を確認し、庭の水際は足元を見て進みます。",
    faq: [
      "庭だけ見学できる？",
      "庭園の見学は無料です。貸室や和室の利用時間とは分けて計画できます。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/spot/0000/1043/1043_4_l.jpg",
    imageAlt: "天寿園の中国庭園の建物と滝",
    photoSource: "https://www.nvcb.or.jp/spot/detail_1043.html",
    sources: [
      "https://tenjyuen.com/",
      "https://www.city.niigata.lg.jp/chuo/shisetsu/yoka/leisure/tenjuen.html"
    ]
  },
  {
    slug: "natural-science-museum",
    name: "新潟県立自然科学館",
    area: "鳥屋野潟・親子で寄れる場所",
    address: "新潟県新潟市中央区女池南3-1-1",
    tagline: "女池で、科学展示とプラネタリウムを組み合わせる",
    about: "体験型の科学展示を巡る県立施設。プラネタリウムもあるので、展示を見て回る時間と座って観覧する時間を組み合わせられます。",
    operator: "新潟県（設置・所管）",
    hours: "火曜休館が基本。開館・投映時刻は公式案内へ",
    fee: "入館有料。プラネタリウムは別料金",
    access: "女池南の科学館入口へ。バスは公式アクセスで当日の便と停留所を確認します。",
    route: [
      "入館時にプラネタリウムの投映回を選ぶ",
      "開演まで体験展示を巡る",
      "晴れていれば女池側の公園へ"
    ],
    photoTip: "屋外から建物の外観を撮り、館内では展示ごとの撮影案内に従います。",
    note: "プラネタリウムと展示の終了時刻は別に確認します。",
    faq: [
      "鳥屋野潟公園も見られる？",
      "女池地区が近く、科学館で屋内展示を楽しんだあとに湖畔へ足を延ばせます。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/spot/0000/1284/1284_2_l.jpg",
    imageAlt: "新潟県立自然科学館の見どころ、科学館の宇宙展示",
    photoSource: "https://www.nvcb.or.jp/spot/detail_1284.html",
    sources: [
      "https://www.sciencemuseum.jp/guide/",
      "https://sciencemuseum.jp/guide/"
    ]
  },
  {
    slug: "ikutopia-shokuka",
    name: "いくとぴあ食花",
    area: "鳥屋野潟・親子で寄れる場所",
    address: "新潟県新潟市中央区清五郎401",
    tagline: "食と花の体験を、子どものペースで選ぶ",
    about: "新潟の食と花をテーマに、園内の展示、庭、参加型プログラムを回れる複合施設。到着したら、その日に参加できる体験を起点にすると動きやすくなります。",
    operator: "新潟市（施設設置。受付・営業は各施設）",
    hours: "休業日と開館時間は園内施設ごと",
    fee: "無料区画と有料の庭園・体験あり",
    access: "清五郎401へ。車の入口と駐車時間条件は施設公式のアクセスを参照。",
    route: [
      "園内マップで体験施設の位置を確認",
      "開始時刻に合わせて食育や花育の体験へ",
      "体験後に展示や庭を歩く"
    ],
    photoTip: "花壇では通路から手前の花と奥の植栽を重ねると、園内の広がりを写せます。",
    note: "火曜は一部施設のみ開館の場合があるので、訪ねる施設を決めて営業日を確認します。",
    faq: [
      "駐車サービスはどこで確認？",
      "対象となる体験や施設の条件があるため、利用前に公式アクセス案内の駐車欄を確認します。"
    ],
    image: "https://storage.googleapis.com/and-komachi_bucket/wsdb/db/おでかけDB/新潟市中央区/清五郎_いくとぴあ食花/od140719_いくとぴあ食花_05_L.JPG",
    imageAlt: "いくとぴあ食花の花壇",
    photoSource: "https://www.andkomachi.com/spot/outing/128763",
    sources: [
      "https://www.ikutopia.com/access/",
      "https://www.ikutopia.art/access/"
    ]
  },
  {
    slug: "toyanogata-meike",
    name: "鳥屋野潟公園女池地区",
    area: "鳥屋野潟・親子で寄れる場所",
    address: "新潟県新潟市中央区女池南3-1-3",
    tagline: "女池の遊歩道から、鳥屋野潟と対岸を眺める",
    about: "県立鳥屋野潟公園の女池地区。湖畔の散策路と展望場所から、鳥屋野潟の水面、対岸のスタジアム、季節の木々を見渡せます。",
    operator: "新潟県（県立公園の所管）",
    hours: "公園の利用時間・駐車場開放は公式アクセスへ",
    fee: "散策無料",
    access: "県立図書館・自然科学館のある女池側へ。地図では「女池地区」で検索します。",
    route: [
      "女池側の入口で園内図を見る",
      "湖畔の遊歩道をたどる",
      "展望場所から対岸を眺める"
    ],
    photoTip: "水面越しに対岸のスタジアムを入れると、鳥屋野潟の幅が伝わります。",
    note: "鐘木地区とは入口が異なります。帰りの交通も女池側で決めておきます。",
    faq: [
      "鐘木地区と同じ入口？",
      "同じ県立公園でも地区が離れています。県立図書館や科学館を目印に女池側へ向かいます。"
    ],
    image: "https://rstatic.enjoytokyo.jp/assets/images/event/39/2038175/img_1.jpg?1759732479=&p=t&w=800",
    imageAlt: "鳥屋野潟公園女池地区の見どころ、女池地区の園路",
    photoSource: "https://www.enjoytokyo.jp/event/2038175/",
    sources: [
      "https://www.toyanogata-park.com/access/",
      "https://niigata-kankou.or.jp/spot/detail_11992.html"
    ]
  },
  {
    slug: "aizu-yaichi-museum",
    name: "新潟市會津八一記念館",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代3-1-1 新潟日報メディアシップ5階",
    tagline: "書と短歌から、新潟の文人・會津八一を知る",
    about: "歌人・書家・美術史家として活動した新潟市名誉市民、會津八一の記念館。短歌と書を一緒に読むと、同じ言葉が作品になる過程をたどれます。",
    operator: "公益財団法人會津八一記念館（指定管理）",
    hours: "開館日・展示替え期間は公式年間カレンダーへ",
    fee: "入館有料。展覧会別の料金は記念館の案内へ",
    access: "萬代橋の万代側にあるメディアシップへ。館内で5階の記念館を目指します。",
    route: [
      "入口で企画展のテーマを確認",
      "歌と書を対応させて鑑賞する",
      "余裕があればビル上層の展望フロアへ"
    ],
    photoTip: "記念館の入館記録は受付周辺など撮影を許可された範囲で。",
    note: "展示作品の撮影は会場の掲示に従います。",
    faq: [
      "展望フロアと同じ受付？",
      "記念館は5階の有料展示施設です。20階の展望フロアとは入口や利用時間が異なります。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2025/12/16b66c8eba8a7554b34eea0ea304fe28-760x570.jpg",
    imageAlt: "新潟市會津八一記念館の見どころ、記念館の展示室",
    photoSource: "https://tjniigata.jp/special/202512shiho_aiduyaichi/",
    sources: [
      "https://aizuyaichi.or.jp/info/hour/",
      "https://aizuyaichi.or.jp/info/fees/",
      "https://www.city.niigata.lg.jp/shisei/seisaku/PPP/shiteikanri/kakubu_kakuku/bunka_sport/shisetsu/bunkaseisaku/aidu.html"
    ]
  },
  {
    slug: "kambara-shrine",
    name: "蒲原神社",
    area: "沼垂・発酵の町",
    address: "新潟県新潟市中央区長嶺町3-18",
    tagline: "沼垂の街歩きで訪ねる、蒲原郷の総鎮守",
    about: "蒲原郷の総鎮守として親しまれる神社。夏の蒲原まつりでも知られ、普段の参拝では鳥居から拝殿へ落ち着いて歩けます。",
    operator: "蒲原神社（社務所）",
    hours: "祭事・授与所の案内は神社公式へ",
    fee: "参拝無料。授与品・祈祷は別途",
    access: "新潟駅の万代口側から長嶺町へ。沼垂テラスや発酵の店と徒歩でつなげられます。",
    route: [
      "長嶺町側の鳥居から入る",
      "拝殿で参拝する",
      "沼垂方面へ歩いて街並みを見る"
    ],
    photoTip: "鳥居の外側から参道の奥行きを写すと、参拝者の通り道を確保できます。",
    note: "祭りの日は参拝経路や交通規制が変わるため、神社と現地の案内に従います。",
    faq: [
      "蒲原まつり以外も訪ねられる？",
      "普段の参拝でも立ち寄れます。露店を目当てにするなら祭りの日程は別に確認します。"
    ],
    image: "https://www.nvcb.or.jp/lsc/upfile/spot/0000/1132/1132_2_l.jpg",
    imageAlt: "蒲原神社の見どころ、神社の入口",
    photoSource: "https://www.nvcb.or.jp/spot/detail_1132.html",
    sources: [
      "https://kanbarajinja.jp/",
      "https://www.nvcb.or.jp/spot/detail_1132.html"
    ]
  },
  {
    slug: "ookama-plaza",
    name: "万代島多目的広場 大かま",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代島4番地2",
    tagline: "魚の荷さばき場だった大屋根の下で、港散歩のひと休み",
    about: "水産物の荷さばき施設を改修した屋内広場と、信濃川沿いの屋外広場から成る公共施設です。かまぼこ型の屋根が建物の目印。一般開放の日は屋内でひと休みでき、催事の日には同じ空間が会場に変わります。",
    operator: "万代島多目的広場にぎわい創出委員会（新潟市の指定管理者）",
    hours: "通常9:00〜21:00。専用利用や点検による変更は施設の予定表へ",
    fee: "一般開放時の入館無料。催事や専用利用は別",
    access: "ピアBandaiから朱鷺メッセ方面へ港沿いに進みます。新潟駅からバスに乗る場合は「朱鷺メッセ」下車。専用駐車場はなく、万代島の周辺駐車場を利用します。",
    route: [
      "万代島4番地2のかまぼこ型の建物を目指す",
      "入口の案内で一般開放か専用利用かを確かめる",
      "屋外広場へ出て、水辺から大屋根と港を眺める"
    ],
    photoTip: "屋外広場から屋根の弧が見える角度を探します。催事開催中の屋内を撮る場合は、来場者の動線を空けます。",
    note: "イベントで屋内を専用利用する日があります。子どもの外遊びや休憩を目当てに訪ねる日は、先に一般開放の予定を確認します。",
    faq: [
      "雨の日も休憩に使える？",
      "一般開放の日は屋根の下で休憩できます。催事で屋内が貸切の日は利用条件が異なります。"
    ],
    image: "https://tjniigata.jp/assets/uploads/2018/03/354e2ed71de8aa5c5766acdeb08e7e62.jpg",
    imageAlt: "旧荷さばき場を改修した大かまの屋内広場とアーチ型の屋根",
    photoSource: "https://tjniigata.jp/outing/201804058ookama/",
    sources: [
      "https://www.niigata-ookama.com/guide",
      "https://www.city.niigata.lg.jp/chuo/shisetsu/yoka/bunka/bandaijima_hiroba.html",
      "https://www.city.niigata.lg.jp/shisei/seisaku/PPP/shiteikanri/sitei4/n_siteijyoukyou03.html"
    ]
  },
  {
    slug: "bandai-terrace",
    name: "万代テラス ハジマリヒロバ",
    area: "万代・信濃川",
    address: "新潟県新潟市中央区万代3丁目2526-2",
    tagline: "信濃川沿いのカウンターで、萬代橋と夕景を眺める",
    about: "万代島地区の港湾緑地にある水辺の広場です。2026年4月の改装で、川に面したロングカウンターや屋内席のあるバーベキュー施設が整いました。市場へ向かう前に橋を眺めたり、帰りに川辺でひと息ついたりできます。",
    operator: "新潟県の港湾緑地。株式会社ピーエイが長期貸付を受け、株式会社ピーエイインカネイト新潟が事業窓口を担当",
    hours: "飲食店・バーベキュー施設は11:00〜22:00の案内。催事や予約枠は施設公式サイトへ",
    fee: "ロングカウンターでの休憩は無料。飲食・バーベキューは有料",
    access: "新潟駅万代口から徒歩約15分。バスは「万代シティバスセンター前」から徒歩約5分。地図では萬代橋の万代側にあるハジマリヒロバを指定します。",
    route: [
      "萬代橋の万代側から信濃川沿いの広場へ",
      "川に面したカウンターで橋と対岸の街並みを眺める",
      "水辺の散策を続け、ピアBandaiと大かま方面へ"
    ],
    photoTip: "日没前は河岸から萬代橋のアーチを、日没後は橋の灯りと水面の反射を狙います。",
    note: "食事やバーベキューを利用する場合は営業と予約枠を確認します。イベントの設営中は通行できる範囲の表示に従います。",
    faq: [
      "飲食店を利用しなくても座れる？",
      "川沿いのロングカウンターは飲食店を利用しない人も休憩に使えます。"
    ],
    image: "https://pbs.twimg.com/media/HIf9T6rbQAEPsH6.jpg",
    imageAlt: "万代テラスの信濃川沿いに並ぶ席",
    photoSource: "https://x.com/bandaiterrace",
    sources: [
      "https://www.bandaiterrace-hajimarihiroba.com/",
      "https://www.pref.niigata.lg.jp/site/kowanshinko/bandaiterrace-r8renewal.html"
    ]
  },
  {
    slug: "yamanoshita-minato-land",
    name: "山の下みなとランド",
    area: "日本海・港の河口",
    address: "新潟県新潟市東区臨海町（山の下みなとタワー隣）",
    tagline: "新潟西港の東岸で、帆船の遊具とローラー滑り台を楽しむ",
    about: "2007年開園の屋外公園です。港町をイメージした帆船型の遊具と、全長約25メートルのローラー滑り台が目印。船の形をした遊具からは信濃川の河口が見えます。",
    operator: "新潟市東区役所 建設課（公園の管理窓口）",
    hours: "4・5月9:00〜18:30、6〜8月9:00〜19:00、9月9:00〜18:00、10・11月9:00〜16:30。12〜3月は冬季閉園",
    fee: "入園無料",
    access: "新潟駅から臨港病院方面の路線バスで「山ノ下」下車、徒歩約3分。駐車場は60台で、土日祝には臨時駐車場の案内もあります。",
    route: [
      "東区臨海町の公園入口から帆船型遊具へ",
      "対象年齢の表示を見て、遊具やローラー滑り台へ",
      "遊んだあとに河口の景色が見える場所でひと休み"
    ],
    photoTip: "帆船の全体を写すなら、遊具から少し離れてマストと船体を同じ画面に入れます。",
    note: "12月から3月は遊具のある公園が閉園です。隣接するタワーは別施設で、開館日は県の案内を確認します。",
    faq: [
      "冬に子どもを連れて遊びに行ける？",
      "公園は12月から3月まで閉園します。帆船遊具や滑り台を目当てにするなら4月から11月に計画します。"
    ],
    image: "https://storage.googleapis.com/and-komachi_bucket/wsdb/db/%E3%81%8A%E3%81%A7%E3%81%8B%E3%81%91DB/%E6%96%B0%E6%BD%9F%E5%B8%82%E6%9D%B1%E5%8C%BA/%E6%96%B0%E6%BD%9F%E5%B8%82-%E5%B1%B1%E3%81%AE%E4%B8%8B%E3%81%BF%E3%81%AA%E3%81%A8%E3%83%A9%E3%83%B3%E3%83%89/%EF%BD%8B%EF%BD%8B130720%E5%B1%B1%E3%81%AE%E4%B8%8B%E3%81%BF%E3%81%AA%E3%81%A8%E3%83%A9%E3%83%B3%E3%83%89_%E5%85%A8%E6%99%AF_m.JPG",
    imageAlt: "山の下みなとランドの帆船型遊具と周囲の滑り台",
    photoSource: "https://www.andkomachi.com/spot/outing/120134",
    sources: [
      "https://www.city.niigata.lg.jp/higashi/shisetsu/yoka/leisure/yamanoshitaminatora.html",
      "https://www.pref.niigata.lg.jp/sec/niigata_kouwan/1356843334428.html"
    ]
  }
];

export const nearbyHref = (place: NearbyPlace) => `/nearby/${place.slug}/`;

export const nearbyMap = (place: NearbyPlace) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.address}`)}`;

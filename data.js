/**
 * 建築学生サーバー - データ管理ファイル
 * このファイル内のテキストを編集・追加するだけで、各ページに自動反映されます。
 */

// ==========================================================================
// 0. YouTube配信・背景動画の共通設定（ここだけ書き換えれば全ページに反映）
// ==========================================================================
const youtubeConfig = {
  // サイト内の「配信を見る」「YouTube公式配信」リンクの飛び先
  liveUrl: "https://www.youtube.com/@MUMEI_1032/live",

  // 【任意・おすすめ】背景動画を「今の最新ライブ配信」に自動追従させたい場合は
  // 「UC」から始まるチャンネルIDをここに入力（例: "UCxxxxxxxxxxxxxxxxxxxxxx"）
  // ※空欄 "" の場合は、下の videoIdOrUrl が背景に流れます
  channelId: "UC4M67y5Gdp9vSmNwL4v9qdQ",

  // 背景に流す特定の配信／動画（URLをそのまま貼っても、11文字の動画IDだけでもOK）
  videoIdOrUrl: "https://www.youtube.com/live/G2NF4WxpQNs?si=GoggEODTBZEGC1Ld"
};

// ==========================================================================
// 1. 上部告知バーのテロップデータ (スライドで自動切り替え)
// ==========================================================================
const announcementsData = [
  {
    badge: "LIVE",
    text: "サーバーの様子はYouTubeにて配信中！",
    linkText: "配信を見る",
    linkUrl: youtubeConfig.liveUrl,
    isExternal: true
  },
  {
    badge: "NEWS",
    text: "【Java版・統合版】参加推奨バージョンが変更されました",
    linkText: "詳細を見る",
    linkUrl: "index.html#sec-about",
    isExternal: false
  },
  {
    badge: "NEWS",
    text: "ワールドデータダウンロードサービスを開始しました",
    linkText: "詳細を見る",
    linkUrl: "index.html#sec-whats-new"
  }
];

// ==========================================================================
// 2. 最新情報・アップデートログ (index.html)
// ==========================================================================
const newsData = {
  currentTopic: {
    badge: "2026/12/14 UPDATED",
    title: "【Java版・Bedrock版】ワールドデータダウンロードサービスを開始しました",
    description: "ご自身のワールドデータを任意のタイミングでダウンロードできるようになりました。ゲーム内で<code>/dlworld</code>を実行すると、10分間有効のIDとパスワードが発行されます。<a href='https://m1032.duckdns.org'>【専用ページ】</a>に発行されたIDとパスワードを使用するとワールドデータのダウンロードが開始されます。",
    sections: [
      {
        heading: "使用方法",
        items: [
          "ゲーム内で<code>/dlworld</code>を実行する",
          "<span class=\"marker\"><a href='https://m1032.duckdns.org'>【ダウンロード専用ページ】</a></span>からIDとパスワードを入力してワールドデータをダウンロードします。",
          "専用ページを開くとダウンロードサービスのみに適応される利用規約が表示されます。同意しない場合はページを閉じてください。"
        ]
      }
    ]
  },
  timeline: [
    { date: "2026/12/14", text: "ワールドデータダウンロードサービス開始"},
    { date: "2026/12/12", text: "Java 26.3 / Bedrock v26.70に対応"},
    { date: "2026/11/02", text: "Bedrock v26.60に対応" },
    { date: "2026/10/12", text: "WorldEdit範囲選択機能の拡張。ウェルカムメッセージ機能の実装" },
    { date: "2026/10/10", text: "ロビーワールドの改良を実施" },
    { date: "2026/10/06", text: "インベントリスロットが置き換わる不具合を修正。ウィンドチャージ上限設定、ワールドメニュー判定改良" },
    { date: "2026/10/05", text: "WorldEdit置換機能 <code>//tool repl</code> コマンドを追加" },
    { date: "2026/10/04", text: "WorldEdit選択範囲の可視化、ペースト前プレビュー（<code>/set view</code>）、短縮コマンド（<code>/s</code>, <code>/c</code>, <code>/p</code>, <code>/d</code>）を実装" },
    { date: "2026/10/03", text: "<span class=\"marker\">第2シーズン サービス開始</span>：ホストサーバースペックの増強、レッドストーン回路の解禁、UI改良" },
    { date: "2026/08/31", text: "第1シーズン サービス終了（希望者へワールドデータの配布を実施）" },
    { date: "2026/08/06", text: "クリエイティブ中にスプラッシュポーションを投げることで空中にガラス足場を生成する支援機能を実装" },
    { date: "2026/07/27", text: "学生サーバー プロジェクト始動" }
  ]
};

// ==========================================================================
// 3. 独自システム・機能解説 (features.html)
// ==========================================================================
const featuresData = [
  
  {
    id: "feat-world-menu",
    title: "ワールドメニュー機能",
    tag: "CORE SYSTEM",
    command: "/wo（メニューを開く）/wo s（設定メニュー）/wo visit（お出かけメニュー）",
    description: "チャットコマンドを入力せずとも、視覚的なインベントリメニューからワールドを移動したり、設定を変更したりすることができます。",
    detail: "自ワールド内の<span class=\"marker\">天候固定（晴れ・雨・雷雨）や時間固定（朝・昼・夜）、初期スポーン地点の設定、PVPのON/OFF切り替え</span>が可能です。"
  },
  {
    id: "feat-build-support",
    title: "空中足場ブロック生成",
    tag: "BUILD SUPPORT",
    command: "クリエイティブモード中にスプラッシュポーションを投擲",
    description: "高所や空中など、ブロックが存在しない場所に建造物を建て始める際の足場作りを劇的に効率化する支援機能です。",
    detail: "ポーションを投げた<span class=\"marker\">プレイヤーの足元にガラスブロックが設置</span>されます。足元に既に別のブロックがある場合はガラスは設置されません。"
  },
  {
    id: "feat-world-edit",
    title: "World Edit",
    tag: "BUILD SUPPORT",
    command: "木の斧を使って左クリック（スマホの方は長押し）で開始地点、右クリック（スマホの方はタップ）で終了地点を指定し、//set [ブロックID]でブロックを設置",
    description: "ブロックの一括設置や削除、コピー・ペーストなどを行う補助ツールです。",
    detail: "上記はあくまでも一例です。その他機能はコマンド一覧表をご覧ください。"
  },
  {
    id: "feat-nametag",
    title: "称号（ネームタグ）システム",
    tag: "CUSTOMIZATION",
    command: "/nametag [設定したい称号]",
    description: "プレイヤーネームの頭上に表示される称号を、自分の好きな文字列に設定・更新できるシステムです。",
    detail: "称号を設定して他の人に自分自身をアピールしてみましょう。"
  },
  {
    id: "feat-command-sign",
    title: "コマンド看板機能",
    tag: "INTERACTIVE",
    command: "「##」から設定したいコマンドを看板に記入 （例）##wo me（自分のワールドに移動するコマンド看板）",
    description: "看板をクリック（タップ）することで、割り当てたコマンドが自動的に発動するギミック看板を設置できます。",
    detail: "ワールド内の特定エリアへのテレポート看板や、簡易アトラクションのスイッチとして応用可能です。看板文字へのカラーコード装飾にも対応しています。<span class=\"marker\">長文の場合はコマンドのスペースが入る位置で改行してください。</span>"
  },

  {
    id: "welcome-message",
    title: "ウェルカムメッセージ",
    tag: "CUSTOMIZATION",
    command: "/wo s msg [任意のメッセージ]",
    description: "自分のワールドにやってきた来訪者に対して自動的にメッセージを送信します。",
    detail: "自分のワールドを紹介する一文を書いてみましょう！"
  },

  {
    id: "sightseeing",
    title: "観光スポット機能",
    tag: "CUSTOMIZATION",
    command: "/wo point add",
    description: "自分のワールドにやってきた来訪者が使える、そのワールド内でのテレポート機能です。",
    detail: "見てもらいたい建築や場所にスポットを登録して、来訪者が訪れやすくなるようにしてみましょう！"
  },

  {
    id: "feat-sit",
    title: "着席機能",
    tag: "LIFESTYLE",
    command: "階段ブロック・ハーフブロックなど右クリック（スマホは１回タップ）で着席 / スニークで起立",
    description: "椅子として配置した階段ブロックやハーフブロック、カーペットなど右クリックすることで、その場に腰掛けることができます。",
    detail: "立ち上がる際はスニーク（しゃがみ）操作を行うだけです。内装の撮影や歓談スペースでの利用に適しています。"
  },
  {
    id: "feat-login-days",
    title: "ログイン日数トラッキング機能",
    tag: "STATISTICS",
    command: "自動集計（ログイン時に記録）",
    description: "サーバーへの累計参加日数を自動でカウント・記録します。",
    detail: "長期にわたってサーバーで活動しているプレイヤーのステータスとして機能します。"
  },
  {
    id: "dlworld",
    title: "ワールドデータダウンロードサービス",
    tag: "BACKUP",
    command: "/dlworld",
    description: "ご自身のワールドデータを任意のタイミングでダウンロードすることができます。",
    detail: "ゲーム内でコマンドを実行し、発行されるIDとパスワードをメモします。<span class=\"marker\"><a href='https://m1032.duckdns.org'>【ダウンロード専用ページ】</a></span>からIDとパスワードを入力してワールドデータをダウンロードします。<br>専用ページを開くとダウンロードサービスのみに適応される利用規約が表示されます。同意しない場合はページを閉じてください。"
  }
];

// ==========================================================================
// 4. サーバーコマンド一覧 (commands.html)
// ==========================================================================
const commandsData = [
  { syntax: "/wo", desc: "ワールド管理メニューを開く", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo me", desc: "自分のワールドにテレポート移動する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo [プレイヤー名]", desc: "指定したプレイヤーのワールドに移動する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo gm [1-3]", desc: "ゲームモードを変更する（1:クリエイティブ / 2:アドベンチャー / 3:スペクテイター）", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo invite", desc: "権限メニューを開く", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo invite [プレイヤー名]", desc: "指定したプレイヤーに自ワールドの建築・編集権限を付与する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo uninvite [プレイヤー名]", desc: "指定したプレイヤーのワールド編集権限を剥奪する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo kick [プレイヤー名]", desc: "指定したプレイヤーを自ワールドからkickする", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo visit", desc: "お出かけリストを開く", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo favo", desc: "現在滞在しているワールドをお気に入りに登録する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo tp [X] [Y] [Z]", desc: "そのワールド内の指定された座標へテレポートする", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo point add", desc: "観光スポットを追加する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo point del [ポイント名]", desc: "観光スポットを削除する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo point rename [変更前のポイント名] [変更後のポイント名]", desc: "観光スポットの名称を変更する", category: "world", categoryLabel: "ワールド基本" },
  { syntax: "/wo point list", desc: "観光スポット一覧表を表示する", category: "world", categoryLabel: "ワールド基本" },
  

  { syntax: "/wo s", desc: "ワールド設定メニューを開く", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s setspawn", desc: "自分のワールドの初期スポーン地点をセット", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s pvp on", desc: "ワールドのPVPをONにする", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s pvp off", desc: "ワールドのPVPをOFFにする", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s settime [day/morning/night]", desc: "ワールドの時間を指定状態に設定", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s stoptime", desc: "ワールドの時間を固定する", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s restartime", desc: "ワールドの時間固定を解除する", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s setweather [clear/rain/thunder]", desc: "ワールドの天候を設定（晴れ/雨/雷雨）", category: "world-setting", categoryLabel: "ワールド設定" },
  { syntax: "/wo s msg [メッセージ]", desc: "ウェルカムメッセージを設定（任意の文字列 / 空欄で削除）", category: "world-setting", categoryLabel: "ワールド設定" },

  { syntax: "//wand", desc: "WorldEditに必要な「木の斧」を入手（左クリック：始点 / 右クリック：終点）", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//set [ブロックID]", desc: "入力したブロックIDを設置", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/s", desc: "短縮コマンド：手に持っているアイテムで //set を実行", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//undo", desc: "直前の操作を取り消す", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/c", desc: "短縮コマンド：//copy の短縮", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/p", desc: "短縮コマンド：//paste の短縮", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/d", desc: "短縮コマンド：//desel（選択解除）の短縮", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/set view", desc: "ペーストのプレビュー表示の切り替え", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "/tool repl [ブロックID]", desc: "ブロック置換ツールコマンド", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//move [距離] [方角]", desc: "指定した方向へ移動させる", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//stack [回数] [方角]", desc: "ブロックを積み重ねる", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//flip [方角]", desc: "コピーしたブロックを指定した方角へ向かって線対称に反転", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//hcyl [ブロックID] [半径] [高さ]", desc: "中が空洞の円柱を作成", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//sel poly", desc: "多角形選択（左クリックで開始、右クリックで頂点追加）", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//sel sphere", desc: "球体選択（左クリックで中心、右クリックで半径）", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//sel cyl", desc: "円柱選択（左クリックで底面中心、右クリックで半径と高さ）", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//sel extend", desc: "拡張選択（右クリックしたブロックを含めて直方体を自動拡大）", category: "worldedit", categoryLabel: "WorldEdit" },
  { syntax: "//sel cuboid", desc: "標準の四角形（直方体）選択に戻す", category: "worldedit", categoryLabel: "WorldEdit" },

  { syntax: "/nametag [称号テキスト]", desc: "称号を任意に設定", category: "other", categoryLabel: "その他" },
  { syntax: "/dlworld", desc: "ワールドデータダウンロードのIDとパスワードを発行", category: "other", categoryLabel: "その他" }
];
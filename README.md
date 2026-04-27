# Simple Alarm

ブラウザだけで動くシンプルなアラームアプリ。HTML / CSS / JS のみ、依存なし。

## 機能

- 現在時刻と日付の表示（秒まで）
- 任意の時刻にアラームをセット
- 時間になったら画面オーバーレイ＋ビープ音で通知
- 「止める」「解除」ボタン

## 使い方

`index.html` をブラウザで開くだけ。

```
open alarm-app/index.html
```

または簡易サーバーで:

```
cd alarm-app
python -m http.server 8000
# → http://localhost:8000
```

## ファイル構成

- `index.html` — マークアップ
- `style.css` — スタイル
- `app.js` — タイマー・アラームロジック

## 補足

- アラーム音はブラウザの Web Audio API で生成しているため、別途ファイルは不要。
- ブラウザのタブを閉じる／スリープすると鳴らへんから注意。

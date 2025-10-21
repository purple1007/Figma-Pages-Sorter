# Figma Pages 排序工具

一個 Figma 插件，可以自動重新排序檔案中的 pages，讓你的工作更有條理。
![](/UI.png)

## 功能特色

- **字母排序**：按照字母順序重新排列 pages
- **保持群組**：分類群組（包含 `━` 符號的 page）位置不變
- **忽略 Emoji**：排序時忽略 emoji 符號，但保留在名稱中

## 排序規則

1. **分類群組識別**：任何包含 `━` 符號的 page 名稱都被視為分類群組
2. **分區排序**：以分類群組為分界點，對每個區段內的 pages 進行排序
3. **Emoji 處理**：排序時忽略 emoji 符號，但保留原始名稱
4. **大小寫不敏感**：不區分大小寫進行排序

### 排序範例

**排序前：**
```
🔥 Design System
📱 Mobile App
━ Components ━━━━━━━━━━
🎨 Button
🔧 Input
━ Pages ━━━━━━━━━━
🏠 Home
📄 About
```

**排序後：**
```
📱 Mobile App
🔥 Design System
━ Components ━━━━━━━━━━
🎨 Button
🔧 Input
━ Pages ━━━━━━━━━━
📄 About
🏠 Home
```

## 安裝與使用

### 開發環境設定

1. **安裝依賴**
   ```bash
   npm install
   ```

2. **編譯 TypeScript**
   ```bash
   npm run build
   ```

3. **監聽模式（開發時使用）**
   ```bash
   npm run watch
   ```

### 在 Figma 中安裝插件

1. 開啟 Figma Desktop 應用程式
2. 前往 `Plugins` → `Development` → `Import plugin from manifest...`
3. 選擇專案目錄中的 `manifest.json` 檔案
4. 插件會出現在你的開發插件清單中

### 使用插件

1. 在 Figma 中開啟要排序的檔案
2. 執行 `Pages Sorter` 插件
3. 點擊「開始排序」按鈕
4. 等待排序完成

## 專案結構

```
figma-pages-sorter/
├── manifest.json      # 插件設定檔
├── code.ts           # 主要邏輯（TypeScript）
├── ui.html           # 使用者介面
├── package.json      # 專案依賴
├── tsconfig.json     # TypeScript 編譯設定
└── README.md         # 說明文件
```

## 技術細節

### 核心演算法

1. **取得所有 pages**：使用 `figma.root.children` 取得所有 pages
2. **識別分類群組**：檢查 page 名稱是否包含 `━` 符號
3. **分區處理**：以分類群組為分界點，將 pages 分成多個區段
4. **區段排序**：對每個區段內的 pages 進行字母排序
5. **重新排列**：使用 `insertChild` API 重新排列 pages

### Emoji 處理

使用正規表達式 `/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu` 來識別 emoji 符號，在排序比較時移除，但保留在實際的 page 名稱中。

### 排序邏輯

使用 `localeCompare` 方法進行排序，支援：
- 不區分大小寫
- 數字排序
- 繁體中文排序

## 開發指南

### 修改排序規則

如需修改排序邏輯，請編輯 `code.ts` 中的以下函數：

- `isCategoryGroup()`：修改分類群組識別規則
- `getSortableName()`：修改名稱處理邏輯
- `sortSectionPages()`：修改排序比較邏輯

### 自訂 UI

修改 `ui.html` 檔案來自訂使用者介面：
- 調整樣式：修改 `<style>` 區塊
- 修改功能：編輯 JavaScript 程式碼
- 新增功能：擴展訊息處理邏輯

## 注意事項

- 插件只會重新排列 pages 的順序，不會修改 page 內容
- 分類群組必須包含 `━` 符號才會被識別
- 排序是永久性的，建議在重要檔案上使用前先備份
- 插件需要 Figma Desktop 應用程式才能運行

## 授權

MIT License

## 更新日誌

### v1.0.0
- 初始版本
- 支援基本的 pages 排序功能
- 支援分類群組識別
- 支援 emoji 處理

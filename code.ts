// Figma Pages Sorter Plugin
// 主要功能：重新排序 Figma 檔案中的 pages，保持分類群組位置不變

// 顯示 UI
figma.showUI(__html__, { width: 300, height: 300 });

// 處理來自 UI 的訊息
figma.ui.onmessage = async (msg) => {
  if (msg.type === 'sort-pages') {
    try {
      await sortPages();
      figma.ui.postMessage({ type: 'success', message: 'Pages 排序完成！' });
    } catch (error) {
      figma.ui.postMessage({ 
        type: 'error', 
        message: `排序失敗：${error instanceof Error ? error.message : '未知錯誤'}` 
      });
    }
  } else if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};

/**
 * 主要排序函數
 */
async function sortPages(): Promise<void> {
  // 取得所有 pages
  const allPages = figma.root.children;
  
  if (allPages.length === 0) {
    throw new Error('沒有找到任何 pages');
  }

  // 將 pages 分成區段（以分類群組為分界點）
  const sections = splitPagesIntoSections(allPages);
  
  // 對每個區段進行排序
  for (const section of sections) {
    if (section.pages.length > 1) {
      sortSectionPages(section.pages);
    }
  }
  
  // 重新排列所有 pages
  await rearrangePages(allPages, sections);
}

/**
 * 將 pages 分成多個區段，以分類群組為分界點
 */
function splitPagesIntoSections(pages: readonly PageNode[]): PageSection[] {
  const sections: PageSection[] = [];
  let currentSection: PageNode[] = [];
  
  for (const page of pages) {
    if (isCategoryGroup(page)) {
      // 如果遇到分類群組，先保存當前區段
      if (currentSection.length > 0) {
        sections.push({ pages: currentSection, isGroup: false });
        currentSection = [];
      }
      // 分類群組自成一個區段
      sections.push({ pages: [page], isGroup: true });
    } else {
      // 普通 page 加入當前區段
      currentSection.push(page);
    }
  }
  
  // 處理最後一個區段
  if (currentSection.length > 0) {
    sections.push({ pages: currentSection, isGroup: false });
  }
  
  return sections;
}

/**
 * 檢查是否為分類群組（包含 ━ 符號）
 */
function isCategoryGroup(page: PageNode): boolean {
  return page.name.includes('━');
}

/**
 * 對區段內的 pages 進行排序
 */
function sortSectionPages(pages: PageNode[]): void {
  pages.sort((a, b) => {
    const nameA = getSortableName(a.name);
    const nameB = getSortableName(b.name);
    return nameA.localeCompare(nameB, 'zh-TW', { 
      sensitivity: 'base',
      numeric: true 
    });
  });
}

/**
 * 取得用於排序的名稱（移除 emoji 並轉小寫）
 */
function getSortableName(name: string): string {
  // 移除 emoji 符號的正規表達式
  const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu;
  return name.replace(emojiRegex, '').trim().toLowerCase();
}

/**
 * 重新排列所有 pages
 */
async function rearrangePages(originalPages: readonly PageNode[], sections: PageSection[]): Promise<void> {
  // 建立新的排序順序
  const newOrder: PageNode[] = [];
  
  for (const section of sections) {
    newOrder.push(...section.pages);
  }
  
  // 重新排列 pages
  for (let i = 0; i < newOrder.length; i++) {
    const page = newOrder[i];
    const currentIndex = figma.root.children.indexOf(page);
    
    if (currentIndex !== i) {
      // 移除 page 並在正確位置插入
      figma.root.insertChild(i, page);
    }
  }
}

/**
 * 區段介面定義
 */
interface PageSection {
  pages: PageNode[];
  isGroup: boolean;
}

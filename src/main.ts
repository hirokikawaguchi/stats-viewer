import './styles.css'
import { initRadarChart } from './chart/radar'
import { initSidebar } from './ui/sidebar'
import { initYearSelector } from './ui/yearSelector'
import { loadAllYearsToMemory } from './api/cache'

async function init(): Promise<void> {
  console.log('初期化開始...')
  
  try {
    // データのプリロード
    await loadAllYearsToMemory()
    
    // UI初期化
    initYearSelector()
    initSidebar()
    initRadarChart()
    
    console.log('初期化完了')
  } catch (error) {
    console.error('初期化エラー:', error)
  }
}

// DOMが読み込まれた後に初期化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  // DOMが既に読み込まれている場合は少し待ってから初期化
  setTimeout(init, 100)
}
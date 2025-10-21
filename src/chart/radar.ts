import * as echarts from 'echarts'

export function initRadarChart(): void {
  console.log('レーダーチャート初期化')
  
  const radarElement = document.getElementById('radar')
  if (!radarElement) {
    console.error('レーダーチャート要素が見つかりません')
    return
  }
  
  try {
    // コンテナのサイズを明示的に設定
    radarElement.style.width = '100%'
    radarElement.style.height = '400px'
    
    const chart = echarts.init(radarElement)
    
    const option = {
      title: {
        text: 'LPGA Stats Viewer',
        left: 'center'
      },
      radar: {
        indicator: [
          { name: 'ドライビングディスタンス', max: 7 },
          { name: 'パーオン率', max: 7 },
          { name: '平均パット数', max: 7 },
          { name: 'パーブレーク率', max: 7 },
          { name: 'リカバリー率', max: 7 },
          { name: 'フェアウェイキープ率', max: 7 }
        ]
      },
      series: [{
        name: '平均',
        type: 'radar',
        data: [{
          value: [4, 4, 4, 4, 4, 4],
          name: '平均'
        }]
      }]
    }
    
    chart.setOption(option)
    
    // 初期化後にリサイズを実行
    setTimeout(() => {
      chart.resize()
    }, 100)
    
    // ウィンドウリサイズ時の対応
    window.addEventListener('resize', () => {
      chart.resize()
    })
    
    console.log('レーダーチャート初期化完了')
  } catch (error) {
    console.error('レーダーチャート初期化エラー:', error)
  }
}

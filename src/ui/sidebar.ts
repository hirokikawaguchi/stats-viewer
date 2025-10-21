import { getMercedesData } from '../data/mercedes'

export function initSidebar(): void {
  console.log('サイドバー初期化')
  
  const playerList = document.getElementById('player-list')
  if (!playerList) return
  
  const players = getMercedesData()
  
  players.forEach((player, idx) => {
    const id = `pl_${player.id || idx}`
    const item = document.createElement('label')
    item.className = 'player-item'
    item.htmlFor = id
    
    const cb = document.createElement('input')
    cb.type = 'checkbox'
    cb.id = id
    cb.value = player.name
    cb.dataset.pid = player.id || ''
    
    const span = document.createElement('span')
    span.className = 'player-name'
    span.textContent = player.name
    
    // Focusボタン
    const focusBtn = document.createElement('button')
    focusBtn.className = 'focus-btn'
    focusBtn.dataset.pid = player.id || ''
    focusBtn.innerHTML = '<span class="focus-icon">🔍</span>'
    focusBtn.title = 'Focusモード'
    
    item.appendChild(cb)
    item.appendChild(span)
    item.appendChild(focusBtn)
    playerList.appendChild(item)
  })
}

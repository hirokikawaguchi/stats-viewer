export function initYearSelector(): void {
  console.log('年選択UI初期化')
  
  const yearSelector = document.querySelector('.year-selector')
  if (!yearSelector) return
  
  yearSelector.innerHTML = `
    <div class="year-controls">
      <div class="year-radio-group">
        <label><input type="radio" name="year" value="2022"> 2022</label>
        <label><input type="radio" name="year" value="2023"> 2023</label>
        <label><input type="radio" name="year" value="2024"> 2024</label>
        <label><input type="radio" name="year" value="2025" checked> 2025</label>
      </div>
      <div class="auto-controls">
        <label>
          <input type="checkbox" id="auto-year-toggle"> Auto
        </label>
      </div>
    </div>
  `
}

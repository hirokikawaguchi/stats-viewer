export interface RadarChartOption {
  tooltip: object
  radar: {
    indicator: Array<{ name: string; min: number; max: number }>
    center: [string, string]
    radius: string
    splitNumber: number
    axisName: object
    splitLine: object
    splitArea: object
    axisLine: object
  }
  series: Array<{
    type: 'radar'
    data: Array<object>
  }>
}

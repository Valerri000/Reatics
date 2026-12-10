import { emptyStatisticsRecords, statisticsReport, statisticsSample } from '@/lib/statisticsReport'

export function statisticsFrameColumns() {
  return 'grid grid-cols-1 gap-4 md:grid-cols-2'
}

export function statisticsFrames() {
  return {
    empty: statisticsReport(emptyStatisticsRecords),
    counts: statisticsReport(statisticsSample),
    columns: statisticsFrameColumns(),
  }
}

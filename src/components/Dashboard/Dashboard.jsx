import React from 'react'
import StatusGrid from './StatusGrid'
import ChartSections from './ChartSections'
import TableSection from './TableSection'
import ActivityFeed from './ActivityFeed'

const Dashboard = () => {
  return (
    <div className='space-y-6'>
      <StatusGrid />
      <ChartSections />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <TableSection />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

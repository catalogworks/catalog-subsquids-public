import React from 'react'
import IndexerProcessors from '@/components/IndexerProcessors'
import { HealthBox } from './HealthBox'
import { RefreshButton } from './RefreshButton'

const Dashboard = () => {
  return (
    <>
      <div className="flex flex-col space-y-8 border border-secondary mx-4 my-4 max-h-fit">
        <IndexerProcessors />
        <HealthBox />
        <RefreshButton />
      </div>
    </>
  )
}

export default Dashboard

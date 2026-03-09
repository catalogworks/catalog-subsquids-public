'use client'
import React, { useEffect, useState } from 'react'

const HASURA_HEALTH_CHECK_URL = 'https://squidward.hasura.app/healthz'

const HasuraHealthStatus = () => {
  const [healthStatus, setHealthStatus] = useState<string | null>(null)

  useEffect(() => {
    const fetchHealthStatus = async () => {
      try {
        const response = await fetch(HASURA_HEALTH_CHECK_URL)

        if (response.ok) {
          setHealthStatus('healthy')
        } else {
          setHealthStatus('unhealthy')
        }
      } catch (error) {
        setHealthStatus('unhealthy')
      }
    }

    fetchHealthStatus()

    const intervalId = setInterval(() => {
      fetchHealthStatus()
    }, 30000) // Polling every 30 seconds

    return () => {
      clearInterval(intervalId)
    }
  }, [])

  return (
    <div>
      <span className={'text-xs font-mono text-gray-500'}>hasura status:</span>
      <span
        className={`font-semibold font-mono ${healthStatus === 'healthy' ? 'text-green-200' : 'text-red-300'
          } text-xs ml-4`}
      >
        {healthStatus}
      </span>
    </div>
  )
}

export default HasuraHealthStatus

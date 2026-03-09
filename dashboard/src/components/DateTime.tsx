'use client'
import { useEffect, useState } from 'react'

const DateTime = () => {
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setCurrentDate(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return <p className="text-xs">{currentDate.toLocaleString()}</p>
}

export default DateTime

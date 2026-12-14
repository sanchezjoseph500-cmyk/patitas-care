import { useCallback, useEffect, useState } from 'react'
import { seedAppointments } from '../data/appointments'

const STORAGE_KEY = 'patitas-care-appointments'
const SYNC_EVENT = 'patitas-care-appointments-updated'

function readAppointments() {
  if (typeof window === 'undefined') return seedAppointments

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return seedAppointments
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : seedAppointments
  } catch {
    return seedAppointments
  }
}

function persistAppointments(appointments) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
    return true
  } catch {
    return false
  }
}

function notifySync() {
  window.dispatchEvent(new Event(SYNC_EVENT))
}

export default function useAppointments() {
  const [appointments, setAppointments] = useState(readAppointments)

  useEffect(() => {
    function refreshFromStorage() {
      setAppointments(readAppointments())
    }

    function handleStorage(event) {
      if (event.key === STORAGE_KEY) refreshFromStorage()
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener(SYNC_EVENT, refreshFromStorage)

    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener(SYNC_EVENT, refreshFromStorage)
    }
  }, [])

  const addAppointment = useCallback(
    (data) => {
      const appointment = {
        ...data,
        id: `cita-${Date.now()}`,
        status: 'Pendiente',
        createdAt: new Date().toISOString(),
      }
      const next = [appointment, ...appointments]
      const saved = persistAppointments(next)
      setAppointments(next)
      notifySync()
      return { appointment, saved }
    },
    [appointments],
  )

  const updateStatus = useCallback(
    (id, status) => {
      const next = appointments.map((appointment) =>
        appointment.id === id ? { ...appointment, status } : appointment,
      )
      const saved = persistAppointments(next)
      setAppointments(next)
      notifySync()
      return saved
    },
    [appointments],
  )

  return { appointments, addAppointment, updateStatus }
}

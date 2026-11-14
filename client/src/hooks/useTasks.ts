import { useEffect, useState } from 'react'
import { createTask, deleteTask as deleteTaskApi, getTasks, updateTask, } from '../services/taskService'
import type { Task, TaskFormData, TaskStatus } from '../types/task'

const STATUS_STORAGE_KEY = 'task-tracker-status-filter'

const isValidStatus = (value: unknown): value is TaskStatus =>
    value === 'To Do' || value === 'In Progress' || value === 'Done'

const getSavedStatus = (): TaskStatus | 'All' => {
    try {
        const saved = localStorage.getItem(STATUS_STORAGE_KEY)

        if (saved === 'All' || isValidStatus(saved)) {
            return saved
        }
    } catch (error) {
        console.error('Unable to access localStorage:', error)
    }

    return 'All'
}

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>(getSavedStatus,)
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        try {
            localStorage.setItem(STATUS_STORAGE_KEY, statusFilter)
        } catch (error) {
            console.error('Unable to access localStorage:', error)
        }
    }, [statusFilter])

    useEffect(() => {
        const loadTasks = async () => {
            try {
                setIsLoading(true)
                setError('')

                const data = await getTasks(
                    statusFilter === 'All' ? undefined : statusFilter,
                )

                setTasks(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch tasks')
            } finally {
                setIsLoading(false)
            }
        }

        loadTasks()
    }, [statusFilter])

    const createNewTask = async (taskData: TaskFormData) => {
        try {
            setIsSaving(true)
            setError('')

            const newTask = await createTask(taskData)

            if (statusFilter === 'All' || newTask.status === statusFilter) {
                setTasks((previousTasks) => [...previousTasks, newTask])
            }

            return newTask
        } catch (err) {
            const message =
                err instanceof Error ? err.message : 'Failed to create task'
            setError(message)
            throw err
        } finally {
            setIsSaving(false)
        }
    }

    const editTask = async (taskId: string, taskData: Partial<TaskFormData>,) => {
        try {
            setIsSaving(true)
            setError('')

            const updatedTask = await updateTask(taskId, taskData)

            setTasks((previousTasks) => {
                if (statusFilter !== 'All' && updatedTask.status !== statusFilter) {
                    return previousTasks.filter((task) => task._id !== taskId)
                }

                return previousTasks.map((task) =>
                    task._id === taskId ? updatedTask : task,
                )
            })

            return updatedTask
        } catch (err) {
            const message =
                err instanceof Error ? err.message : 'Failed to update task'
            setError(message)
            throw err
        } finally {
            setIsSaving(false)
        }
    }

    const removeTask = async (taskId: string) => {
        try {
            setError('')
            await deleteTaskApi(taskId)

            setTasks((previousTasks) =>
                previousTasks.filter((task) => task._id !== taskId),
            )
        } catch (err) {
            const message =
                err instanceof Error ? err.message : 'Failed to delete task'
            setError(message)
            throw err
        }
    }

    return { tasks, statusFilter, setStatusFilter, isLoading, isSaving, error, createNewTask, editTask, removeTask, }
}
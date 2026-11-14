import type { ApiMessageResponse, ApiResponse, Task, TaskFormData, TaskStatus, } from '../types/task'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const getTasks = async (status?: TaskStatus): Promise<Task[]> => {
    const query = status ? `?status=${encodeURIComponent(status)}` : ''

    const response = await fetch(`${API_URL}/tasks${query}`)
    const result: ApiResponse<Task[]> = await response.json()

    if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch tasks')
    }

    return result.data
}

// Create a task
export const createTask = async (taskData: TaskFormData,): Promise<Task> => {
    const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
    })

    const result: ApiResponse<Task> = await response.json()

    if (!response.ok) {
        throw new Error(result.message || 'Failed to create task')
    }

    return result.data
}

// Update task details
export const updateTask = async (taskId: string, taskData: Partial<TaskFormData>,): Promise<Task> => {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
    })

    const result: ApiResponse<Task> = await response.json()

    if (!response.ok) {
        throw new Error(result.message || 'Failed to update task')
    }

    return result.data
}

// Delete a task
export const deleteTask = async (taskId: string): Promise<void> => {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'DELETE',
    })

    const result: ApiMessageResponse = await response.json()

    if (!response.ok) {
        throw new Error(result.message || 'Failed to delete task')
    }
}


export type TaskStatus = 'To Do' | 'In Progress' | 'Done'

export type TaskPriority = 'Low' | 'Medium' | 'High'

export interface Task {
    _id: string
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
    createdAt: string
    updatedAt: string
}

export interface TaskFormData {
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
}

export interface ApiResponse<T> {
    success: boolean
    message?: string
    count?: number
    data: T
}

export interface ApiMessageResponse {
    success: boolean
    message?: string
}

export type TaskSortOption =
    | 'oldest'
    | 'newest'
    | 'priority-high'
    | 'priority-low'

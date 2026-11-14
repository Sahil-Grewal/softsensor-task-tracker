
import { useEffect, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import type {Task, TaskFormData, TaskPriority, TaskStatus,} from '../types/task'

type TaskFormProps = {
    onSubmit: (taskData: TaskFormData) => Promise<void>
    onCancel: () => void
    initialTask?: Task | null
    isSubmitting?: boolean
}

function TaskForm({ onSubmit, onCancel, initialTask = null, isSubmitting = false, }: TaskFormProps) {
    const isEditing = Boolean(initialTask)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState<TaskPriority>('Medium')
    const [status, setStatus] = useState<TaskStatus>('To Do')

    useEffect(() => {
        setTitle(initialTask?.title ?? '')
        setDescription(initialTask?.description ?? '')
        setPriority(initialTask?.priority ?? 'Medium')
        setStatus(initialTask?.status ?? 'To Do')
    }, [initialTask])

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const trimmedTitle = title.trim()

        if (!trimmedTitle) return

        await onSubmit({ title: trimmedTitle, description: description.trim(), priority, status, })
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-heading">
                <div>
                    <h2>{isEditing ? 'Edit Task' : 'Create New Task'}</h2>
                    <p>
                        {isEditing
                            ? 'Update your task details below.'
                            : 'Add a new task to your list.'}
                    </p>
                </div>

                <button
                    type="button"
                    className="icon-button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    aria-label="Close form"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="form-group">
                <label htmlFor="title">Task Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Enter task title"
                    maxLength={100}
                    required
                    autoFocus
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Add task details (optional)"
                />
            </div>

            <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    value={priority}
                    onChange={(event) =>
                        setPriority(event.target.value as TaskPriority)
                    }
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            {isEditing && (
                <div className="form-group">
                    <label htmlFor="task-status">Status</label>
                    <select
                        id="task-status"
                        value={status}
                        onChange={(event) =>
                            setStatus(event.target.value as TaskStatus)
                        }
                    >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>
            )}

            <div className="form-actions">
                <button
                    type="button"
                    className="cancel-button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancel
                </button>

                <button
                    className="submit-button"
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? 'Saving...'
                        : isEditing
                            ? 'Update Task'
                            : 'Create Task'}
                </button>
            </div>
        </form>
    )
}

export default TaskForm

import { Eye, EyeOff, Pencil, Trash2 } from 'lucide-react'
import type { Task } from '../types/task'
import TaskDetails from './TaskDetails'

type TaskCardProps = {
    task: Task
    isExpanded: boolean
    onToggleDetails: (taskId: string) => void
    onEdit: (task: Task) => void
    onDelete: (task: Task) => void
}

function TaskCard({ task, isExpanded, onToggleDetails, onEdit, onDelete, }: TaskCardProps) {
    return (
        <article className="task-card">
            <div className="task-card-header">
                <h3>{task.title}</h3>

                <div className="task-actions">
                    <button
                        type="button"
                        className="icon-button"
                        onClick={() => onToggleDetails(task._id)}
                        aria-label={isExpanded ? 'Hide task details' : 'View task details'}
                        title={isExpanded ? 'Hide details' : 'View details'}
                    >
                        {isExpanded ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                    <button
                        type="button"
                        className="icon-button"
                        onClick={() => onEdit(task)}
                        aria-label="Edit task"
                        title="Edit task"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        type="button"
                        className="icon-button delete-icon"
                        onClick={() => onDelete(task)}
                        aria-label="Delete task"
                        title="Delete task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {isExpanded && <TaskDetails task={task} />}
        </article>
    )
}

export default TaskCard
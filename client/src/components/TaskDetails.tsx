
import type { Task } from '../types/task'

type TaskDetailsProps = {
    task: Task
}

function TaskDetails({ task }: TaskDetailsProps) {
    const formattedDate = new Date(task.createdAt).toLocaleDateString(
        'en-IN',
        {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        },
    )

    return (
        <div className="task-details">
            <p className="task-description">
                {task.description || 'No description provided.'}
            </p>

            <div className="task-meta">
                <span className={`status-badge status-${task.status.toLowerCase().replace(' ', '-')}`}>
                    {task.status}
                </span>

                <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority} Priority
                </span>
            </div>

            <p className="task-date">Created on {formattedDate}</p>
        </div>
    )
}

export default TaskDetails

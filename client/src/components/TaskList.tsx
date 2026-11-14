import type { Task } from '../types/task'
import TaskCard from './TaskCard'

type TaskListProps = {
    tasks: Task[]
    expandedTaskIds: string[]
    onToggleDetails: (taskId: string) => void
    onEdit: (task: Task) => void
    onDelete: (task: Task) => void
    emptyMessage?: string
}

function TaskList({ tasks, expandedTaskIds, onToggleDetails, onEdit, onDelete, emptyMessage = 'Create a new task to get started.', }: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <h3>No tasks found</h3>
                <p>{emptyMessage}</p>
            </div>
        )
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    isExpanded={expandedTaskIds.includes(task._id)}
                    onToggleDetails={onToggleDetails}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default TaskList
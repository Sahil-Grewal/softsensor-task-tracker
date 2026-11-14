import { Search } from 'lucide-react'
import type {TaskPriority, TaskSortOption, TaskStatus,} from '../types/task'

type TaskFiltersProps = {
    statusFilter: TaskStatus | 'All'
    priorityFilter: TaskPriority | 'All'
    searchQuery: string
    sortOption: TaskSortOption
    onFilterChange: (status: TaskStatus | 'All') => void
    onPriorityChange: (priority: TaskPriority | 'All') => void
    onSearchChange: (query: string) => void
    onSortChange: (sort: TaskSortOption) => void
}

function TaskFilters({ statusFilter, priorityFilter, searchQuery, sortOption, onFilterChange, onPriorityChange, onSearchChange, onSortChange, }: TaskFiltersProps) {
    const statuses: TaskStatus[] = [
        'To Do',
        'In Progress',
        'Done',
    ]

    const priorities: TaskPriority[] = [
        'Low',
        'Medium',
        'High',
    ]

    const handleStatusClick = (status: TaskStatus) => {
        onFilterChange(statusFilter === status ? 'All' : status)
    }

    const handlePriorityClick = (priority: TaskPriority) => {
        onPriorityChange(
            priorityFilter === priority ? 'All' : priority,
        )
    }

    return (
        <div className="tasks-toolbar">
            <div className="toolbar-title">
                <h2>My Tasks</h2>
            </div>

            <div className="task-search">
                <Search size={17} />
                <input
                    type="search"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    aria-label="Search tasks by title or description"
                />
            </div>

            <div className="filter-sections">
                <div className="chip-filter-group">
                    <span className="filter-label">Status</span>
                    <div className="filter-chips">
                        {statuses.map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={`filter-chip ${statusFilter === status ? 'active' : ''
                                    }`}
                                aria-pressed={statusFilter === status}
                                onClick={() => handleStatusClick(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="chip-filter-group">
                    <span className="filter-label">Priority</span>
                    <div className="filter-chips">
                        {priorities.map((priority) => (
                            <button
                                key={priority}
                                type="button"
                                className={`filter-chip ${priorityFilter === priority ? 'active' : ''
                                    }`}
                                aria-pressed={priorityFilter === priority}
                                onClick={() => handlePriorityClick(priority)}
                            >
                                {priority}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sort-row">
                <div className="sort-control">
                    <label htmlFor="sort-filter">Sort by</label>
                    <select
                        id="sort-filter"
                        value={sortOption}
                        onChange={(event) =>
                            onSortChange(event.target.value as TaskSortOption)
                        }
                    >
                        <option value="oldest">Oldest first</option>
                        <option value="newest">Newest first</option>
                        <option value="priority-high">Highest priority</option>
                        <option value="priority-low">Lowest priority</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default TaskFilters
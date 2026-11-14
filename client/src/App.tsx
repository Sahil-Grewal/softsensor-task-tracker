import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import './App.css'

import TaskForm from './components/TaskForm'
import TaskFilters from './components/TaskFilters'
import TaskList from './components/TaskList'
import ConfirmDialog from './components/ConfirmDialog'

import { useTasks } from './hooks/useTasks'
import type {
  Task,
  TaskFormData,
  TaskPriority,
  TaskSortOption,
} from './types/task'

const PRIORITY_STORAGE_KEY = 'task-tracker-priority-filter'
const SEARCH_STORAGE_KEY = 'task-tracker-search'
const SORT_STORAGE_KEY = 'task-tracker-sort'
const EXPANDED_STORAGE_KEY = 'task-tracker-expanded-tasks'

const isValidPriority = (value: unknown): value is TaskPriority =>
  value === 'Low' || value === 'Medium' || value === 'High'

const isValidSortOption = (value: unknown): value is TaskSortOption =>
  value === 'oldest' ||
  value === 'newest' ||
  value === 'priority-high' ||
  value === 'priority-low'

const readStorage = <T,>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
): T => {
  try {
    const saved = localStorage.getItem(key)

    if (saved === null) return fallback

    const parsed: unknown = JSON.parse(saved)

    return isValid(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

const saveStorage = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The application continues to work if storage is unavailable.
  }
}

const isString = (value: unknown): value is string =>
  typeof value === 'string'

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(isString)

function App() {
  const {
    tasks,
    statusFilter,
    setStatusFilter,
    isLoading,
    isSaving,
    error,
    createNewTask,
    editTask,
    removeTask,
  } = useTasks()

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'All'>(
    () =>
      readStorage(
        PRIORITY_STORAGE_KEY,
        'All',
        (value): value is TaskPriority | 'All' =>
          value === 'All' || isValidPriority(value),
      ),
  )

  const [searchQuery, setSearchQuery] = useState(() =>
    readStorage(SEARCH_STORAGE_KEY, '', isString),
  )

  const [sortOption, setSortOption] = useState<TaskSortOption>(() =>
    readStorage(SORT_STORAGE_KEY, 'oldest', isValidSortOption),
  )

  const [expandedTaskIds, setExpandedTaskIds] = useState<string[]>(() =>
    readStorage(EXPANDED_STORAGE_KEY, [], isStringArray),
  )

  // Save UI preferences whenever they change.
  useEffect(() => {
    saveStorage(PRIORITY_STORAGE_KEY, priorityFilter)
  }, [priorityFilter])

  useEffect(() => {
    saveStorage(SEARCH_STORAGE_KEY, searchQuery)
  }, [searchQuery])

  useEffect(() => {
    saveStorage(SORT_STORAGE_KEY, sortOption)
  }, [sortOption])

  useEffect(() => {
    saveStorage(EXPANDED_STORAGE_KEY, expandedTaskIds)
  }, [expandedTaskIds])

  // Filter and sort tasks without changing the original array.
  const visibleTasks = useMemo(() => {
    let result = [...tasks]

    if (priorityFilter !== 'All') {
      result = result.filter(
        (task) => task.priority === priorityFilter,
      )
    }

    const query = searchQuery.trim().toLowerCase()

    if (query) {
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          (task.description || '').toLowerCase().includes(query),
      )
    }

    const priorityRank: Record<TaskPriority, number> = {
      High: 3,
      Medium: 2,
      Low: 1,
    }

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()

      switch (sortOption) {
        case 'newest':
          return dateB - dateA

        case 'priority-high':
          return (
            priorityRank[b.priority] - priorityRank[a.priority] ||
            dateA - dateB
          )

        case 'priority-low':
          return (
            priorityRank[a.priority] - priorityRank[b.priority] ||
            dateA - dateB
          )

        case 'oldest':
        default:
          return dateA - dateB
      }
    })

    return result
  }, [tasks, priorityFilter, searchQuery, sortOption])

  const hasActiveFilters =
    statusFilter !== 'All' ||
    priorityFilter !== 'All' ||
    searchQuery.trim() !== '' ||
    sortOption !== 'oldest'

  const hasSearchOrFilters =
    statusFilter !== 'All' ||
    priorityFilter !== 'All' ||
    searchQuery.trim() !== ''

  const handleClearFilters = () => {
    setStatusFilter('All')
    setPriorityFilter('All')
    setSearchQuery('')
    setSortOption('oldest')
  }

  const handleToggleDetails = (taskId: string) => {
    setExpandedTaskIds((previousIds) =>
      previousIds.includes(taskId)
        ? previousIds.filter((id) => id !== taskId)
        : [...previousIds, taskId],
    )
  }

  const handleCreateClick = () => {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  const handleEditClick = (task: Task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleFormSubmit = async (taskData: TaskFormData) => {
    if (editingTask) {
      await editTask(editingTask._id, taskData)
    } else {
      await createNewTask(taskData)
    }

    setIsFormOpen(false)
    setEditingTask(null)
  }

  const handleDeleteConfirm = async () => {
    if (!taskToDelete) return

    try {
      setIsDeleting(true)
      await removeTask(taskToDelete._id)

      setExpandedTaskIds((previousIds) =>
        previousIds.filter((id) => id !== taskToDelete._id),
      )

      setTaskToDelete(null)
    } catch {
      // The useTasks hook already stores the error message.
    } finally {
      setIsDeleting(false)
    }
  }

  const handleFormCancel = () => {
    setIsFormOpen(false)
    setEditingTask(null)
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <h1>Mini Task Tracker</h1>
          <p>Organize your work, one task at a time.</p>
        </div>

        <button
          type="button"
          className="create-task-button"
          onClick={handleCreateClick}
        >
          <Plus size={18} />
          Create Task
        </button>
      </header>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className={`dashboard-layout ${isFormOpen ? 'has-form' : ''}`}>
        <section className="tasks-panel">
          <TaskFilters
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            searchQuery={searchQuery}
            sortOption={sortOption}
            onFilterChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
            onSearchChange={setSearchQuery}
            onSortChange={setSortOption}
          />

          <div className="task-count-row">
            <span>
              Showing <strong>{visibleTasks.length}</strong> of{' '}
              <strong>{tasks.length}</strong> tasks
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                className="clear-filters-button"
                onClick={handleClearFilters}
              >
                Clear filters
              </button>
            )}
          </div>

          {isLoading ? (
            <p className="state-message">Loading tasks...</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              expandedTaskIds={expandedTaskIds}
              onToggleDetails={handleToggleDetails}
              onEdit={handleEditClick}
              onDelete={setTaskToDelete}
              emptyMessage={
                hasSearchOrFilters
                  ? 'No tasks match your search or selected filters.'
                  : 'Create your first task to get started.'
              }
            />
          )}
        </section>

        {isFormOpen && (
          <aside className="form-panel">
            <TaskForm
              key={editingTask?._id ?? 'new-task'}
              onSubmit={handleFormSubmit}
              onCancel={handleFormCancel}
              initialTask={editingTask}
              isSubmitting={isSaving}
            />
          </aside>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        title="Delete task?"
        message={`Are you sure you want to delete "${taskToDelete?.title ?? ''}"? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setTaskToDelete(null)}
        isLoading={isDeleting}
      />
    </main>
  )
}

export default App
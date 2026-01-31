"use client";
import React, { useState } from 'react';
import BoardTopBar from '../../components/board/BoardTopBar';
import ContextMenu from '../../components/board/ContextMenu';
import CreateTaskModal from '../../components/board/CreateTaskModal';
import KanbanColumn from '../../components/board/KanbanColumn';
import { Task } from '../../components/board/TaskCard';
import TaskListView from '../../components/board/TaskListView';

// Mock Data
const INITIAL_TASKS: Task[] = [
  { id: '1', key: 'PROJ-120', title: 'Research new caching strategies for Redis implementation', priority: 'Medium', type: 'Feature', assignees: ['JD'], comments: 3, status: 'BACKLOG' },
  { id: '2', key: 'PROJ-142', title: 'Update copyright year in footer', priority: 'Low', type: 'Design', assignees: ['AL'], comments: 1, status: 'BACKLOG' },
  { id: '3', key: 'PROJ-115', title: 'Implement OAuth 2.0 Flow for Google Login', priority: 'High', type: 'Feature', assignees: ['https://i.pravatar.cc/100?img=33'], comments: 8, status: 'TO DO' },
  { id: '4', key: 'PROJ-118', title: 'Design empty states for dashboard widgets', priority: 'Medium', type: 'Design', assignees: ['https://i.pravatar.cc/100?img=47'], comments: 0, status: 'TO DO' },
  { id: '5', key: 'PROJ-108', title: 'Fix responsive header bug on mobile devices', priority: 'High', type: 'Bug', assignees: ['https://i.pravatar.cc/100?img=12'], comments: 2, status: 'IN PROGRESS' },
  { id: '6', key: 'PROJ-111', title: 'Stripe Gateway integration', priority: 'Medium', type: 'Feature', assignees: [], comments: 13, status: 'IN PROGRESS' },
];

export default function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  
  const [createModal, setCreateModal] = useState<{
    isOpen: boolean;
    status: Task['status'];
  }>({ isOpen: false, status: 'BACKLOG' });

  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    taskId: string;
  } | null>(null);

  // Filter Tasks
  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.key.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const backlogTasks = filteredTasks.filter(t => t.status === 'BACKLOG');
  const todoTasks = filteredTasks.filter(t => t.status === 'TO DO');
  const inProgressTasks = filteredTasks.filter(t => t.status === 'IN PROGRESS');

  const openCreateModal = (status: Task['status']) => {
    setCreateModal({ isOpen: true, status });
  };

  const handleCreateTask = (title: string) => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newKey = `PROJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTask: Task = {
      id: newId,
      key: newKey,
      title: title,
      priority: 'Low', // Default
      type: 'Feature', // Default
      assignees: [],
      comments: 0,
      status: createModal.status
    };
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    setContextMenu(null);
  };

  const handleContextMenu = (e: React.MouseEvent, taskId: string) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.pageX,
      y: e.pageY,
      taskId
    });
  };

  return (
    <div className="flex flex-col h-full bg-background p-8 overflow-hidden relative">
      <BoardTopBar 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      
      {viewMode === 'board' ? (
        <div 
          className="flex-1 flex gap-6 overflow-x-auto pb-4"
          onClick={() => setContextMenu(null)}
        >
          <KanbanColumn 
            title="BACKLOG" 
            count={backlogTasks.length} 
            tasks={backlogTasks} 
            color="gray"
            onAddProp={() => openCreateModal('BACKLOG')}
            onContextMenu={handleContextMenu}
          />
          <KanbanColumn 
            title="TO DO" 
            count={todoTasks.length} 
            tasks={todoTasks} 
            color="blue"
            onAddProp={() => openCreateModal('TO DO')}
            onContextMenu={handleContextMenu}
          />
          <KanbanColumn 
            title="IN PROGRESS" 
            count={inProgressTasks.length} 
            tasks={inProgressTasks} 
            color="purple"
            onAddProp={() => openCreateModal('IN PROGRESS')}
            onContextMenu={handleContextMenu}
          />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto" onClick={() => setContextMenu(null)}>
           <TaskListView tasks={filteredTasks} onContextMenu={handleContextMenu} />
        </div>
      )}

      {contextMenu && (
        <ContextMenu 
          x={contextMenu.x}
          y={contextMenu.y}
          taskId={contextMenu.taskId}
          onClose={() => setContextMenu(null)}
          onDelete={handleDeleteTask}
        />
      )}

      <CreateTaskModal 
        isOpen={createModal.isOpen}
        onClose={() => setCreateModal(prev => ({ ...prev, isOpen: false }))}
        onSubmit={handleCreateTask}
        status={createModal.status}
      />
    </div>
  );
}

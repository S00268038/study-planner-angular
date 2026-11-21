export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  _id: string;
  title: string;
  description?: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
  module: string; // the _id of the module this task belongs to
  createdAt: string;
  updatedAt: string;
}

export type TaskInput = Omit<Task, '_id' | 'createdAt' | 'updatedAt'>;
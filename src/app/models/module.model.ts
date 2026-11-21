export interface StudyModule {
  _id: string;
  name: string;
  code: string;
  lecturer: string;
  semester: number;
  createdAt: string;
  updatedAt: string;
}

// What we send when creating a module (the server adds the rest)
export type ModuleInput = Omit<StudyModule, '_id' | 'createdAt' | 'updatedAt'>;
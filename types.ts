export interface Chapter {
  id: string;
  title: string;
  description: string;
  section: 'fundamentals' | 'process' | 'microstructure' | 'defects';
}

export interface GeneratedContent {
  content: string; // Markdown content
  keyPoints: string[];
  isLoading: boolean;
  error?: string;
}

export enum ContentType {
  SUMMARY = 'SUMMARY',
  DETAILS = 'DETAILS',
  QUIZ = 'QUIZ'
}
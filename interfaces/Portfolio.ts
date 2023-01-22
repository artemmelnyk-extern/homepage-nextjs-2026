import { MarkdownItem } from './Markdown';

// only unique properties are defined here
export interface Portfolio extends MarkdownItem {
    coverImage: string;
    employee: string;
    employmentTime: number;
    employeeImage: string;
    highlights: string[];
  }
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  code?: string;
  codeLanguage?: string;
  timestamp: number;
  isStreaming?: boolean;
}

export interface ModelInfo {
  estimatedPrintSize: string;
  volume: string;
  material: string;
  printTime: string;
}

export type AppScreen = 'chat' | 'viewer';

export type FileFormat = 'STL' | 'STEP' | '3MF' | 'OBJ' | 'SCAD';

export interface DownloadOption {
  format: FileFormat;
  icon: string;
  description: string;
  size: string;
}

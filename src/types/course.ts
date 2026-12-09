export type AppSection =
  | 'inicio'
  | 'modulos'
  | 'laboratorio'
  | 'envivo'
  | 'notas'
  | 'proyecto';

export type QuestionType = 'dropdown' | 'true_false';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface VideoChapter {
  id: string;
  title: string;
  durationSec: number;
  narration: string;
  visualType:
    | 'entry_windows'
    | 'ribbon_tour'
    | 'slide_anatomy'
    | 'first_slide'
    | 'design_rules'
    | 'animations_demo'
    | 'shortcuts_flow'
    | 'export_formats';
  keyPoints: string[];
}

export interface PracticalTask {
  id: string;
  title: string;
  instruction: string;
  type: 'sequence' | 'identify' | 'fix_slide' | 'scenario_select';
  items: { id: string; label: string; detail?: string }[];
  correctOrderOrId: string | string[];
  successFeedback: string;
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  summary: string;
  durationLabel: string;
  level: 'Inicial' | 'Intermedio' | 'Avanzado';
  objectives: string[];
  videoChapters: VideoChapter[];
  lessons: {
    heading: string;
    body: string;
    tip: string;
  }[];
  practicalTask: PracticalTask;
  quiz: QuizQuestion[];
}

export interface PowerPointZone {
  id: string;
  code: number;
  name: string;
  category: string;
  description: string;
  proTip: string;
  shortcut?: string;
}

export interface ShortcutItem {
  id: string;
  keys: string[];
  keyComboDisplay: string;
  category: 'Archivo' | 'Diapositivas' | 'Edición' | 'Formato' | 'Presentación';
  action: string;
  description: string;
  example: string;
}

export interface ExportFormatItem {
  id: string;
  extension: string;
  name: string;
  bestFor: string;
  keepsAnimations: boolean;
  editable: boolean;
  steps: string[];
  warning: string;
}

export interface SlideLayoutType {
  id: 'portada' | 'contenido' | 'dos_columnas' | 'datos' | 'linea_tiempo' | 'cierre';
  name: string;
  description: string;
}

export interface SlideItem {
  id: string;
  layout: SlideLayoutType['id'];
  title: string;
  subtitle: string;
  bullets: string[];
  accentNote: string;
  transition: 'ninguna' | 'desvanecer' | 'empujar' | 'transformar';
  animation: 'ninguna' | 'aparecer' | 'desplazar' | 'zoom';
}

export interface SlideTheme {
  id: string;
  name: string;
  bgClass: string;
  textClass: string;
  subTextClass: string;
  accentHex: string;
  surfaceBg: string;
}

export interface ModuleProgressRecord {
  moduleId: string;
  videoWatched: boolean;
  practiceCompleted: boolean;
  quizScore: number;
  quizPassed: boolean;
  attempts: number;
  updatedAt?: string;
}

export interface ShortcutProgressRecord {
  completedIds: string[];
  bestStreak: number;
  accuracy: number;
}

export interface FinalProjectRecord {
  title: string;
  studentName: string;
  themeId: string;
  slides: SlideItem[];
  rubricScore: number;
  status: 'draft' | 'approved';
  certificateCode: string;
  updatedAt?: string;
}

export interface DownloadableMaterial {
  id: string;
  title: string;
  moduleRef: string;
  format: string;
  sizeLabel: string;
  description: string;
  fileName: string;
  mimeType: string;
  content: string;
}

export interface LiveClassSession {
  id: string;
  title: string;
  instructor: string;
  role: string;
  schedule: string;
  duration: string;
  status: 'En vivo ahora' | 'Próxima sesión' | 'Grabación disponible';
  topicSummary: string;
  agenda: string[];
  demoSlides: {
    heading: string;
    points: string[];
    highlight: string;
  }[];
}

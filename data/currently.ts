export interface CurrentlyItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  link?: string;
}

export const currentlyItems: CurrentlyItem[] = [
  {
    id: 'building',
    title: 'Building a RAG-powered knowledge base',
    description: 'Exploring retrieval-augmented generation with vector databases and LLMs for enterprise document search.',
    icon: 'Brain',
  },
  {
    id: 'learning',
    title: 'Learning distributed systems design',
    description: 'Reading "Designing Data-Intensive Applications" and building a mini Kafka clone in Go.',
    icon: 'BookOpen',
  },
  {
    id: 'reading',
    title: 'Reading "Clean Architecture"',
    description: 'Deepening my understanding of software design principles and system boundaries.',
    icon: 'BookMarked',
  },
];

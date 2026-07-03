export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: '¿En qué mes se conocieron?',
    options: ['Diciembre', 'Enero', 'Marzo', 'Julio'],
    correctIndex: 1,
  },
  {
    id: 'q2',
    question: '¿Dónde fue su primera cita?',
    options: ['Cine', 'Café Luna', 'Restaurante italiano', 'Parque'],
    correctIndex: 1,
  },
  {
    id: 'q3',
    question: '¿Qué día se hicieron oficiales?',
    options: ['1 de enero', '20 de enero', '14 de febrero', '10 de julio'],
    correctIndex: 2,
  },
  {
    id: 'q4',
    question: '¿A dónde fue su primer viaje juntos?',
    options: ['La playa', 'Valle Escondido', 'La ciudad', 'Otro país'],
    correctIndex: 1,
  },
  {
    id: 'q5',
    question: '¿Cuál fue la canción de su primera cita?',
    options: ['A Thousand Years', 'Perfect', 'Just the Way You Are', 'Ninguna'],
    correctIndex: 1,
  },
];

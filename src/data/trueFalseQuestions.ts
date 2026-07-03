export type TrueFalseQuestion = {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
};

export const trueFalseQuestions: TrueFalseQuestion[] = [
  {
    id: 'tf1',
    statement: 'Las parejas que se ríen juntas seguido reportan mayor satisfacción en la relación.',
    answer: true,
    explanation: 'El humor compartido fortalece la conexión emocional entre ambos.',
  },
  {
    id: 'tf2',
    statement: 'Discutir de vez en cuando es señal de que una relación va mal.',
    answer: false,
    explanation: 'Las discusiones saludables, bien manejadas, ayudan a resolver diferencias.',
  },
  {
    id: 'tf3',
    statement: 'Expresar gratitud por pequeños gestos fortalece el vínculo de pareja.',
    answer: true,
    explanation: 'Reconocer los detalles diarios mantiene viva la conexión.',
  },
  {
    id: 'tf4',
    statement: 'Pasar todo el tiempo juntos es siempre mejor para la relación.',
    answer: false,
    explanation: 'El espacio individual también es clave para una relación sana.',
  },
  {
    id: 'tf5',
    statement: 'Recordar fechas importantes ayuda a que la pareja se sienta valorada.',
    answer: true,
    explanation: 'Los pequeños detalles como recordar fechas comunican cuidado.',
  },
  {
    id: 'tf6',
    statement: 'La comunicación abierta reduce malentendidos en la relación.',
    answer: true,
    explanation: 'Hablar claramente evita muchos conflictos innecesarios.',
  },
];

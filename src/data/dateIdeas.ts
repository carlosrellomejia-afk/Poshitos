export type Budget = 'bajo' | 'medio' | 'alto';
export type TimeAvailable = 'corto' | 'medio' | 'largo';
export type Weather = 'cualquiera' | 'soleado' | 'lluvioso';
export type Distance = 'cerca' | 'lejos';
export type Setting = 'interior' | 'exterior';

export type DateIdea = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  budget: Budget;
  time: TimeAvailable;
  weather: Weather;
  distance: Distance;
  setting: Setting;
};

export const dateIdeas: DateIdea[] = [
  { id: 'd1', title: 'Maratón de películas en casa', description: 'Palomitas, mantas y sus películas favoritas.', emoji: '🎬', budget: 'bajo', time: 'medio', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd2', title: 'Picnic al atardecer', description: 'Lleven una canasta con sus snacks favoritos a un parque cercano.', emoji: '🧺', budget: 'bajo', time: 'medio', weather: 'soleado', distance: 'cerca', setting: 'exterior' },
  { id: 'd3', title: 'Clase de cocina en casa', description: 'Elijan una receta nueva y cocínenla juntos desde cero.', emoji: '👩‍🍳', budget: 'medio', time: 'medio', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd4', title: 'Ruta de cafeterías nuevas', description: 'Descubran una cafetería que no conozcan.', emoji: '☕️', budget: 'bajo', time: 'corto', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd5', title: 'Escapada de fin de semana', description: 'Reserven un lugar a pocas horas y desconéctense.', emoji: '🧳', budget: 'alto', time: 'largo', weather: 'cualquiera', distance: 'lejos', setting: 'exterior' },
  { id: 'd6', title: 'Noche de juegos de mesa', description: 'Torneo casero con snacks y su música favorita.', emoji: '🎲', budget: 'bajo', time: 'corto', weather: 'lluvioso', distance: 'cerca', setting: 'interior' },
  { id: 'd7', title: 'Caminata + mirador', description: 'Encuentren un buen mirador cerca y vean el atardecer.', emoji: '🌅', budget: 'bajo', time: 'medio', weather: 'soleado', distance: 'cerca', setting: 'exterior' },
  { id: 'd8', title: 'Cena en el restaurante que quieren probar', description: 'Ese lugar que tienen guardado en la wishlist.', emoji: '🍽️', budget: 'alto', time: 'medio', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd9', title: 'Clase de baile', description: 'Salsa, bachata o lo que se anime. Reirse es parte del plan.', emoji: '💃', budget: 'medio', time: 'corto', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd10', title: 'Museo o exposición de arte', description: 'Un plan perfecto para un día lluvioso.', emoji: '🖼️', budget: 'medio', time: 'medio', weather: 'lluvioso', distance: 'cerca', setting: 'interior' },
  { id: 'd11', title: 'Spa casero para dos', description: 'Velas, mascarillas y buena música. Cero pantallas.', emoji: '🛁', budget: 'bajo', time: 'medio', weather: 'cualquiera', distance: 'cerca', setting: 'interior' },
  { id: 'd12', title: 'Aventura al aire libre', description: 'Kayak, ciclismo o senderismo, lo que tengan cerca.', emoji: '🚴', budget: 'medio', time: 'largo', weather: 'soleado', distance: 'lejos', setting: 'exterior' },
];

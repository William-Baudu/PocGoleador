export type Question = {
  id: number;
  question: string;
  answers: string[];
  correctAnswer: number;
  difficulty: 1 | 2 | 3;
  theme: string;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "Qui a remporté la Coupe du Monde 2022 au Qatar ?",
    answers: ["France", "Argentine", "Croatie", "Maroc"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Coupe du Monde",
  },
  {
    id: 2,
    question: "Combien de Ballons d'Or Lionel Messi a-t-il remporté ?",
    answers: ["6", "7", "8", "5"],
    correctAnswer: 2,
    difficulty: 2,
    theme: "Distinctions",
  },
  {
    id: 3,
    question: "Quel club a remporté la Ligue des Champions 2023 ?",
    answers: ["Real Madrid", "Manchester City", "Inter Milan", "Bayern Munich"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Ligue des Champions",
  },
  {
    id: 4,
    question: "Qui est le meilleur buteur de l'histoire de la Ligue des Champions ?",
    answers: ["Lionel Messi", "Cristiano Ronaldo", "Robert Lewandowski", "Karim Benzema"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Ligue des Champions",
  },
  {
    id: 5,
    question: "En quelle année la France a-t-elle remporté sa première Coupe du Monde ?",
    answers: ["1984", "1998", "2000", "1986"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Coupe du Monde",
  },
  {
    id: 6,
    question: "Quel joueur détient le record de buts en une saison de Liga ?",
    answers: ["Cristiano Ronaldo", "Lionel Messi", "Luis Suárez", "Karim Benzema"],
    correctAnswer: 1,
    difficulty: 2,
    theme: "Records",
  },
  {
    id: 7,
    question: "Combien de joueurs composent une équipe de football sur le terrain ?",
    answers: ["10", "11", "12", "9"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Règles",
  },
  {
    id: 8,
    question: "Quel pays a remporté le plus de Coupes du Monde ?",
    answers: ["Allemagne", "Italie", "Brésil", "Argentine"],
    correctAnswer: 2,
    difficulty: 1,
    theme: "Coupe du Monde",
  },
  {
    id: 9,
    question: "Qui a marqué le but de la main en quart de finale de la Coupe du Monde 1986 ?",
    answers: ["Pelé", "Diego Maradona", "Zinedine Zidane", "Michel Platini"],
    correctAnswer: 1,
    difficulty: 2,
    theme: "Coupe du Monde",
  },
  {
    id: 10,
    question: "Quel club Kylian Mbappé a-t-il rejoint en 2024 ?",
    answers: ["Manchester City", "Real Madrid", "Bayern Munich", "Chelsea"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Transferts",
  },
  {
    id: 11,
    question: "Combien de fois le Real Madrid a-t-il remporté la Ligue des Champions ?",
    answers: ["12", "14", "15", "10"],
    correctAnswer: 2,
    difficulty: 2,
    theme: "Ligue des Champions",
  },
  {
    id: 12,
    question: "Quel gardien français a remporté la Coupe du Monde 2018 ?",
    answers: ["Hugo Lloris", "Steve Mandanda", "Mike Maignan", "Alphonse Areola"],
    correctAnswer: 0,
    difficulty: 1,
    theme: "Coupe du Monde",
  },
  {
    id: 13,
    question: "Quel club anglais a remporté le triplé en 1999 ?",
    answers: ["Liverpool", "Arsenal", "Manchester United", "Chelsea"],
    correctAnswer: 2,
    difficulty: 2,
    theme: "Histoire",
  },
  {
    id: 14,
    question: "Combien de minutes dure un match de football réglementaire ?",
    answers: ["80", "90", "100", "120"],
    correctAnswer: 1,
    difficulty: 1,
    theme: "Règles",
  },
  {
    id: 15,
    question: "Quel joueur a inscrit le plus de buts en Coupe du Monde ?",
    answers: ["Pelé", "Miroslav Klose", "Ronaldo", "Gerd Müller"],
    correctAnswer: 1,
    difficulty: 2,
    theme: "Coupe du Monde",
  },
  {
    id: 16,
    question: "Dans quel stade se joue la finale de la Coupe de France ?",
    answers: ["Parc des Princes", "Stade Vélodrome", "Stade de France", "Groupama Stadium"],
    correctAnswer: 2,
    difficulty: 1,
    theme: "France",
  },
  {
    id: 17,
    question: "Quel club a remporté le plus de titres de champion de France ?",
    answers: ["Olympique de Marseille", "AS Monaco", "Paris Saint-Germain", "AS Saint-Étienne"],
    correctAnswer: 2,
    difficulty: 2,
    theme: "France",
  },
  {
    id: 18,
    question: "Qui est le meilleur buteur de l'histoire de l'équipe de France ?",
    answers: ["Thierry Henry", "Michel Platini", "Olivier Giroud", "Just Fontaine"],
    correctAnswer: 2,
    difficulty: 2,
    theme: "France",
  },
  {
    id: 19,
    question: "Quel joueur a le plus de sélections en équipe de France ?",
    answers: ["Thierry Henry", "Hugo Lloris", "Lilian Thuram", "Marcel Desailly"],
    correctAnswer: 1,
    difficulty: 2,
    theme: "France",
  },
  {
    id: 20,
    question: "En quelle année le PSG a-t-il été fondé ?",
    answers: ["1960", "1970", "1980", "1990"],
    correctAnswer: 1,
    difficulty: 3,
    theme: "France",
  },
];

export function getRandomQuestions(count: number): Question[] {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getQuestionsByTheme(theme: string): Question[] {
  return questions.filter((q) => q.theme === theme);
}

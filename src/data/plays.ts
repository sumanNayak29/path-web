export interface Play {
  id: number;
  title: string;
  /** Poster / card thumbnail */
  image: string;
  year?: string;
  genre?: string;
  description?: string;
  /**
   * Per-play slideshow images.
   * Files live in  public/plays/<folder>/
   */
  gallery?: string[];
}

export const plays: Play[] = [
  {
    id: 1,
    title: 'Kanyadaan',
    image: '/plays/kanyadaan/kanyadaanPoster.jpg',
    year: '2023',
    genre: 'Drama',
    description: 'A powerful portrayal of social norms, sacrifice, and the bonds of family.',
    gallery: [
      '/plays/kanyadaan/kanyadaanPoster.jpg',
      '/plays/kanyadaan/kanyadaan1.jpg',
      '/plays/kanyadaan/kanyadaan2.jpg',
      '/plays/kanyadaan/Kanyadaan3.jpg',
      '/plays/kanyadaan/Kanyadaan4.jpg',
      '/plays/kanyadaan/Kanyadaan5.jpg',
    ],
  },
  {
    id: 2,
    title: 'Panchi',
    image: '/plays/panchi/panchiPoster.jpg',
    year: '2021',
    genre: 'Musical',
    description: 'A lyrical journey of freedom, longing, and the human spirit.',
    gallery: [
      '/plays/panchi/panchiPoster.jpg',
      '/plays/panchi/panchi1.jpg',
      '/plays/panchi/panchi2.jpg',
      '/plays/panchi/panchi3.jpg',
      '/plays/panchi/panchi4.jpg',
      '/plays/panchi/panchi5.jpg',
    ],
  },
  {
    id: 3,
    title: 'Wrong Turn',
    image: '/plays/wrong-turn/WrongTurnPoster.jpg',
    year: '2019',
    genre: 'Thriller',
    description: 'A gripping thriller exploring choices and their irreversible consequences.',
    gallery: [
      '/plays/wrong-turn/WrongTurnPoster.jpg',
      '/plays/wrong-turn/WrongTurn1.jpg',
      '/plays/wrong-turn/WrongTurn2.jpg',
      '/plays/wrong-turn/WrongTurn3.jpg',
      '/plays/wrong-turn/WrongTurn4.jpg',
      '/plays/wrong-turn/WrongTurn5.jpg',
    ],
  },
];
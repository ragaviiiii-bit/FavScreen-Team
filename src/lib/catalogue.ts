export type Mood = 'Edge of my seat' | 'A good cry' | 'Laugh out loud' | 'Blow my mind'
export type Kind = 'Movie' | 'Anime' | 'Web Series'
export type Artwork =
  | 'walls'
  | 'mountain'
  | 'cursed-eye'
  | 'ship'
  | 'notebook'
  | 'bathhouse'
  | 'desert'
  | 'atomic'
  | 'gotham'
  | 'mirror'
  | 'space'
  | 'web'
  | 'gate'
  | 'fungus'
  | 'kitchen'
  | 'corridor'
  | 'gothic'
  | 'fog-city'

export type CatalogueItem = {
  id: string
  title: string
  year: number
  genre: string
  kind: Kind
  moods: Mood[]
  artwork: Artwork
  colors: [string, string, string]
  rating: string
}

export const moods: Mood[] = [
  'Edge of my seat',
  'A good cry',
  'Laugh out loud',
  'Blow my mind',
]

export const catalogue: CatalogueItem[] = [
  {
    id: 'dune-part-two', title: 'Dune: Part Two', year: 2024, genre: 'Sci-Fi',
    kind: 'Movie', moods: ['Blow my mind'], artwork: 'desert',
    colors: ['#141e38', '#df9b59', '#63404a'], rating: '8.5',
  },
  {
    id: 'demon-slayer', title: 'Demon Slayer', year: 2019, genre: 'Adventure',
    kind: 'Anime', moods: ['Edge of my seat'], artwork: 'mountain',
    colors: ['#15283d', '#db714f', '#91b2b2'], rating: '8.5',
  },
  {
    id: 'stranger-things', title: 'Stranger Things', year: 2016, genre: 'Sci-Fi',
    kind: 'Web Series', moods: ['Edge of my seat'], artwork: 'gate',
    colors: ['#151c36', '#e23e43', '#272037'], rating: '8.7',
  },
  {
    id: 'attack-on-titan', title: 'Attack on Titan', year: 2013, genre: 'Dark fantasy',
    kind: 'Anime', moods: ['Edge of my seat'], artwork: 'walls',
    colors: ['#172638', '#d07b50', '#756a61'], rating: '9.1',
  },
  {
    id: 'the-batman', title: 'The Batman', year: 2022, genre: 'Crime',
    kind: 'Movie', moods: ['Edge of my seat'], artwork: 'gotham',
    colors: ['#111923', '#bd493d', '#3b4650'], rating: '7.8',
  },
  {
    id: 'death-note', title: 'Death Note', year: 2006, genre: 'Mystery',
    kind: 'Anime', moods: ['Blow my mind'], artwork: 'notebook',
    colors: ['#191a26', '#bc3746', '#6c6372'], rating: '8.6',
  },
  {
    id: 'oppenheimer', title: 'Oppenheimer', year: 2023, genre: 'Drama',
    kind: 'Movie', moods: ['Blow my mind'], artwork: 'atomic',
    colors: ['#191923', '#e1a15e', '#743b39'], rating: '8.3',
  },
  {
    id: 'jujutsu-kaisen', title: 'Jujutsu Kaisen', year: 2020, genre: 'Supernatural',
    kind: 'Anime', moods: ['Edge of my seat', 'Blow my mind'], artwork: 'cursed-eye',
    colors: ['#17152a', '#d54870', '#63426f'], rating: '8.6',
  },
  {
    id: 'the-last-of-us', title: 'The Last of Us', year: 2023, genre: 'Drama',
    kind: 'Web Series', moods: ['A good cry'], artwork: 'fungus',
    colors: ['#1e2b2a', '#c17d54', '#52665c'], rating: '8.7',
  },
  {
    id: 'one-piece', title: 'One Piece', year: 1999, genre: 'Adventure',
    kind: 'Anime', moods: ['Laugh out loud'], artwork: 'ship',
    colors: ['#173351', '#68a4af', '#edaa6d'], rating: '9.0',
  },
  {
    id: 'interstellar', title: 'Interstellar', year: 2014, genre: 'Sci-Fi',
    kind: 'Movie', moods: ['Blow my mind'], artwork: 'space',
    colors: ['#101b31', '#ba795e', '#455e77'], rating: '8.7',
  },
  {
    id: 'the-bear', title: 'The Bear', year: 2022, genre: 'Drama',
    kind: 'Web Series', moods: ['Edge of my seat'], artwork: 'kitchen',
    colors: ['#242226', '#d0834f', '#57534b'], rating: '8.6',
  },
  {
    id: 'spirited-away', title: 'Spirited Away', year: 2001, genre: 'Fantasy',
    kind: 'Anime', moods: ['A good cry'], artwork: 'bathhouse',
    colors: ['#1a2a3d', '#e69a72', '#795168'], rating: '9.3',
  },
  {
    id: 'everything-everywhere', title: 'Everything Everywhere All at Once',
    year: 2022, genre: 'Sci-Fi', kind: 'Movie', moods: ['Laugh out loud', 'Blow my mind'],
    artwork: 'mirror', colors: ['#25203e', '#e57b66', '#597795'], rating: '7.8',
  },
  {
    id: 'severance', title: 'Severance', year: 2022, genre: 'Mystery',
    kind: 'Web Series', moods: ['Blow my mind'], artwork: 'corridor',
    colors: ['#202b39', '#82a6a7', '#4b596a'], rating: '8.7',
  },
  {
    id: 'spider-verse', title: 'Spider-Man: Across the Spider-Verse', year: 2023,
    genre: 'Animation', kind: 'Movie', moods: ['Blow my mind'], artwork: 'web',
    colors: ['#282048', '#ed5765', '#4c86b8'], rating: '8.6',
  },
  {
    id: 'wednesday', title: 'Wednesday', year: 2022, genre: 'Mystery',
    kind: 'Web Series', moods: ['Laugh out loud'], artwork: 'gothic',
    colors: ['#1e1b2b', '#a28bb3', '#5c4d69'], rating: '8.0',
  },
  {
    id: 'sherlock', title: 'Sherlock', year: 2010, genre: 'Crime',
    kind: 'Web Series', moods: ['Edge of my seat'], artwork: 'fog-city',
    colors: ['#1b2430', '#8e9ba3', '#4e5864'], rating: '9.1',
  },
]

import earthbound from '../../assets/favorites/earthbound.jpg'
import splatoon from '../../assets/favorites/splatoon.jpg'
import smash from '../../assets/favorites/smash.jpg'
import backToTheFuture from '../../assets/favorites/back-to-the-future.jpg'
import theGiver from '../../assets/favorites/the-giver.jpg'
import bigHero6 from '../../assets/favorites/big-hero-6.jpg'
import mazeRunner from '../../assets/favorites/the-maze-runner.png'
import emptyCups from '../../assets/favorites/empty-cups.jpg'
import topOfTheWorld from '../../assets/favorites/top-of-the-world.jpg'
import lieToMe from '../../assets/favorites/lie-to-me.jpg'
import steak from '../../assets/favorites/steak.jpg'
import sushi from '../../assets/favorites/sushi.jpg'
import pizza from '../../assets/favorites/pizza.jpg'

export type Favorite = { title: string, image: string, artist?: string, runnerUp?: boolean, description?: string }
export const categories = ['Games', 'Movies', 'Songs', 'Foods'] as const
export type Category = typeof categories[number]

export const sampleGames: Favorite[] = [
  { title: 'EarthBound', image: earthbound, description: 'Went deeper into psychology than I would have thought. Favorite gaming experience by far.' },
  { title: 'Splatoon (Wii U)', image: splatoon, description: 'THE ART, GAMEPLAY, AND MUSIC! Loved this on the Wii U.' },
  { title: 'Super Smash Bros. Ultimate', image: smash, description: 'I main Inkling and Mario...just thought you should know.' }
]

export const favorites: Record<Category, Favorite[]> = {
  Games: [],
  Movies: [
    { title: 'Back to the Future', image: backToTheFuture, description: 'Probably the best cinematic experience of all time (get it?) :D' },
    { title: 'The Giver', image: theGiver, description: 'Learning how to be human in a world where everything has been chosen for you fascinates me.' },
    { title: 'Big Hero 6', image: bigHero6, description: 'Definitely sparked my love for technology and programming. Beautiful story too.' },
    { title: 'The Maze Runner', image: mazeRunner, runnerUp: false, description: 'I\'m obsessed with the action and tone across the series. The book was wonderful too.' }
  ],
  Songs: [
    { title: 'Empty Cups', artist: 'Charlie Puth', image: emptyCups, description: 'Probably some of the best work Charlie has ever done. I love how simple the production and melody are.' },
    { title: 'Top of the World', artist: 'Greek Fire', image: topOfTheWorld, description: 'The lead vocalist impresses me with his range every time I listen.' },
    { title: 'Lie to Me', artist: '5 Seconds of Summer', image: lieToMe, description: 'I listen to 1:58-2:00 on repeat. And the harmonies feel very beach boys. One of those songs I guess.' }
  ],
  Foods: [
    { title: 'Steak', image: steak, description: 'Medium. In case you were wondering.' },
    { title: 'Sushi', image: sushi, description: '$5 sushi at publix >>>' },
    { title: 'Pizza', image: pizza, description: 'Words can\'t begin to express my love for pizza, so they won\'t! :)' }
  ]
}

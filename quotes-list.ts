interface quote {
  text: string;
  episode: string;
}

const quotes: quote[] = [
  {
    text: "Anyone Who Tries to Make Everyone Happy Is Admirable.",
    episode: "Episode 1098",
  },
  {
    text: "I'm Going to Become King of the Pirates!",
    episode: "Episode 1",
  },
  {
    text: "Being Alone Is More Painful Than Getting Hurt.",
    episode: "Episode 495",
  },
  {
    text: "If It's a Boring Adventure, I Don't Want to Do It.",
    episode: "Episode 400",
  },
  {
    text: "If You Don't Take Risks, You Can't Create a Future.",
    episode: "Clockwork Island Adventure",
  },
  {
    text: "As Long As I Live, There Are Infinite Chances!",
    episode: "Episode 1051",
  },
];

export const randomQuote = () => {
  const index = Math.floor(Math.random() * quotes.length);
  const quote = quotes[index];
  return quote;
};

console.log(randomQuote());

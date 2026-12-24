interface Data {
  data: {
    AiringSchedule: AiringSchedule;
  };
}

interface AiringSchedule {
  airingAt: number;
  episode: number;
  media: Media;
}

interface Media {
  id: number;
  title: Title;
}

interface Title {
  english: string;
  romaji: string;
}

interface MessageProps {
  days: number;
  finalHours: number;
  finalMinutes: number;
  episode: number;
  title: string;
  mediaId: number;
}

const query = `
query NextEpisode($mediaId: Int) {
  AiringSchedule(mediaId: $mediaId ,notYetAired: true, sort: TIME, ) {
    airingAt
    episode
    media {
      id
      title {
        english
        romaji
      }
    }
  }
}
`;

const variables = {
  mediaId: 21,
};

const url = "https://graphql.anilist.co",
  options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: query,
      variables: variables,
    }),
  };

export default async function fetchQuery() {
  try {
    const response = await fetch(url, options);
    const data = response.json();
    return data;
  } catch (error: any) {
    handleError(error);
  }
}

const data = await fetchQuery();
const handledData = handleData(data);
handleMessage(handledData);

function handleDate(time: number) {
  const days = Math.trunc(time);
  const left = time - days;

  const hours = left * 24;
  const left2 = hours - Math.trunc(hours);

  const minutes = Math.trunc(left2 * 60);

  const finalHours = Math.trunc(hours);
  const finalMinutes = Math.trunc(minutes);

  return { days, finalHours, finalMinutes };
}

async function handleMessage(props: MessageProps) {
  const { DISCORD_CHANNEL_ID, DISCORD_TOKEN } = process.env;
  const url = `https://discord.com/api/v10/channels/${DISCORD_CHANNEL_ID}/messages`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bot ${DISCORD_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: `Episode ${props.episode} in ${props.days} days ${props.finalHours} hours ${props.finalMinutes} minutes`,
        embeds: [
          {
            title: props.title,
            url: `https://anilist.co/anime/${props.mediaId}`,
            description: `Episode ${props.episode} airs in ${props.days} days, ${props.finalHours} hours, and ${props.finalMinutes} minutes.`,
          },
        ],
      }),
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (error: any) {
    console.error(error.message);
  }
}

export function handleData(data: Data) {
  const now = Date.now() / 1000;
  const secondsTillEpisode = data.data.AiringSchedule.airingAt - now;
  const daysTillEpisode = secondsTillEpisode / 86400;

  const { days, finalHours, finalMinutes } = handleDate(daysTillEpisode);

  const episode = data.data.AiringSchedule.episode;
  const title = data.data.AiringSchedule.media.title.english;
  const mediaId = data.data.AiringSchedule.media.id;

  return { days, finalHours, finalMinutes, episode, title, mediaId };
}

function handleError(error: Error) {
  alert("Error, check console");
  console.error(error);
}

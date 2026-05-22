export type VideoItem = {
  id: string;
  title: string;
  src: string;
  thumbnail: string;
  objectPosition?: string;
};

export type VideoRow = {
  title: string;
  items: VideoItem[];
  size?: "default" | "large";
};

export type HeroMeta = {
  id: string;
  title: string;
  description: string;
  src: string;
  thumbnail?: string;
  year?: number;
  duration?: string;
  rating?: string;
  maturityTags?: string[];
  cast?: string[];
  genres?: string[];
  moods?: string[];
};

export type SiteContent = {
  hero: HeroMeta;
  rows: VideoRow[];
};

// To add a new video: drop a .mp4 into public/videos/ and a thumbnail into public/thumbnails/
// then add an entry to the rows array below.
export const content: SiteContent = {
  hero: {
    id: "hero",
    title: "OYE!",
    description:
      "5 years of dating you, 15 years of knowing you and an eternity to spend!",
    src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779415397/hero_l7rjzx.mp4",
    thumbnail: "/thumbnails/hero.jpg",
    year: 2024,
    duration: "1h 47m",
    rating: "TV-MA",
    maturityTags: ["language", "mild violence"],
    cast: ["Ada Lovelace", "Alan Turing", "Grace Hopper"],
    genres: ["Drama", "Technology", "Dark Comedy"],
    moods: ["Exciting", "Cerebral"],
  },
  rows: [
    {
      title: "Trending Now",
      items: [
        {
          id: "t1",
          title: "OYE!",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779415397/hero_l7rjzx.mp4",
          thumbnail: "/thumbnails/sample1.jpg",
        },
      ],
    },
    {
      title: "All Time Favourites",
      items: [
        {
          id: "om4",
          title: "Hum Tum",
          src: "/videos/humtum.mp4",
          thumbnail: "/thumbnails/HumTum.jpeg",
        },
        {
          id: "om5",
          title: "Kal Ho Naa Ho",
          src: "/videos/Kalhonaho.mp4",
          thumbnail: "/thumbnails/Kalhonaho.jpg",
        },
        {
          id: "om6",
          title: "No Strings",
          src: "/videos/nostrings.mp4",
          thumbnail: "/thumbnails/nostrings.jpeg",
        },
        {
          id: "om7",
          title: "Ok Jaanu",
          src: "/videos/okjaanu.mp4",
          thumbnail: "/thumbnails/okjaanu.jpg",
        },
      ],
    },
    {
      title: "5-6-7-8",
      items: [
        {
          id: "dq1",
          title: "Dil Mere",
          src: "/videos/DilMere.mp4",
          thumbnail: "/thumbnails/dilmere.jpeg",
          objectPosition: "top",
        },
        {
          id: "dq2",
          title: "Candlelight",
          src: "/videos/candlelight.mp4",
          thumbnail: "/thumbnails/candlelight.jpeg",
        },
        {
          id: "dq3",
          title: "Tu Mera Hero",
          src: "/videos/tumerahero.mp4",
          thumbnail: "/thumbnails/tumerahero.jpeg",
        },
        {
          id: "dq4",
          title: "Saathi Chal",
          src: "/videos/saathichal.mp4",
          thumbnail: "/thumbnails/saathichal.jpeg",
        },
        {
          id: "dq5",
          title: "Salame Ishq",
          src: "/videos/salameishq.mp4",
          thumbnail: "/thumbnails/salameishq.jpeg",
        },
        {
          id: "dq6",
          title: "Bachata",
          src: "/videos/bachata.mp4",
          thumbnail: "/thumbnails/bachata.jpeg",
        },
        {
          id: "dq7",
          title: "PK",
          src: "/videos/PK.mp4",
          thumbnail: "/thumbnails/pk.jpeg",
        },
        {
          id: "dq8",
          title: "Anuv Jain",
          src: "/videos/anuvjain.mp4",
          thumbnail: "/thumbnails/anuvjain.jpeg",
          objectPosition: "top",
        },
        {
          id: "dq9",
          title: "Perfect",
          src: "/videos/perfect.mp4",
          thumbnail: "/thumbnails/perfect.jpg",
          objectPosition: "top",
        },
        {
          id: "dq10",
          title: "Senorita",
          src: "/videos/senorita.mp4",
          thumbnail: "/thumbnails/senorita.jpg",
        },
        {
          id: "dq11",
          title: "Clubbing",
          src: "/videos/clubbing.mp4",
          thumbnail: "/thumbnails/clubbing.jpeg",
        },
      ],
    },
    {
      title: "Dinner Tonight?",
      items: [
        {
          id: "dd1",
          title: "Dinner 1",
          src: "/videos/dinner1.mp4",
          thumbnail: "/thumbnails/dinner1.jpeg",
        },
        {
          id: "dd2",
          title: "Dinner 2",
          src: "/videos/dinner2.mp4",
          thumbnail: "/thumbnails/dinner2.jpeg",
        },
        {
          id: "dd3",
          title: "Dinner 3",
          src: "/videos/dinner3.mp4",
          thumbnail: "/thumbnails/dinner3.jpeg",
        },
        {
          id: "dd4",
          title: "Dinner 4",
          src: "/videos/dinner4.mp4",
          thumbnail: "/thumbnails/dinner4.jpeg",
        },
        {
          id: "dd5",
          title: "Dinner 5",
          src: "/videos/dinner5.mp4",
          thumbnail: "/thumbnails/dinner5.jpeg",
        },
        {
          id: "dd6",
          title: "Dinner 6",
          src: "/videos/dinner6.mp4",
          thumbnail: "/thumbnails/dinner6.jpeg",
        },
        {
          id: "dd7",
          title: "Dinner 7",
          src: "/videos/dinner7.mp4",
          thumbnail: "/thumbnails/dinner7.jpeg",
        },
        {
          id: "dd8",
          title: "Dinner 8",
          src: "/videos/dinner8.mp4",
          thumbnail: "/thumbnails/dinner8.jpeg",
        },
      ],
    },
  ],
};

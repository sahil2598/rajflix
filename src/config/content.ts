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
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416280/humtum_diiehh.mp4",
          thumbnail: "/thumbnails/HumTum.jpeg",
        },
        {
          id: "om5",
          title: "Kal Ho Naa Ho",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779417661/Kalhonaho.mp4",
          thumbnail: "/thumbnails/kalhonaho.jpg",
        },
        {
          id: "om6",
          title: "No Strings Attached",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779417668/nostrings.mp4",
          thumbnail: "/thumbnails/nostrings.jpeg",
        },
        {
          id: "om7",
          title: "Ok Jaanu",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779417662/OkJaanu.mp4",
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
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416234/DilMere_dzva7y.mp4",
          thumbnail: "/thumbnails/dilmere.jpeg",
          objectPosition: "top",
        },
        {
          id: "dq2",
          title: "Candlelight",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416230/candlelight_kisagc.mp4",
          thumbnail: "/thumbnails/candlelight.jpeg",
        },
        {
          id: "dq3",
          title: "Tu Mera Hero",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416288/tumerahero_ge9jxz.mp4",
          thumbnail: "/thumbnails/tumerahero.jpeg",
        },
        {
          id: "dq4",
          title: "Saathi Chal",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416250/saathichal_ujyhqg.mp4",
          thumbnail: "/thumbnails/saathichal.jpeg",
        },
        {
          id: "dq5",
          title: "Salame Ishq",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416259/salameishq_jryuld.mp4",
          thumbnail: "/thumbnails/salameishq.jpeg",
        },
        {
          id: "dq6",
          title: "Bachata",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416281/bachata_wtpypu.mp4",
          thumbnail: "/thumbnails/bachata.jpeg",
        },
        {
          id: "dq7",
          title: "PK",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416253/pk_aa8abr.mp4",
          thumbnail: "/thumbnails/pk.jpeg",
        },
        {
          id: "dq8",
          title: "Anuv Jain",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416229/Anuvjain_bg2qor.mp4",
          thumbnail: "/thumbnails/anuvjain.jpeg",
          objectPosition: "top",
        },
        {
          id: "dq9",
          title: "Perfect",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416288/perfect_hol3ns.mov",
          thumbnail: "/thumbnails/perfect.jpg",
          objectPosition: "top",
        },
        {
          id: "dq10",
          title: "Senorita",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416264/senorita_oqlndh.mp4",
          thumbnail: "/thumbnails/senorita.jpg",
        },
        {
          id: "dq11",
          title: "Clubbing",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416233/clubbing_snaexg.mp4",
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
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416238/dinner1_qocmfr.mp4",
          thumbnail: "/thumbnails/dinner1.jpeg",
        },
        {
          id: "dd2",
          title: "Dinner 2",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416234/dinner2_e33mhk.mp4",
          thumbnail: "/thumbnails/dinner2.jpeg",
        },
        {
          id: "dd3",
          title: "Dinner 3",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416234/dinner3_mdubi5.mp4",
          thumbnail: "/thumbnails/dinner3.jpeg",
        },
        {
          id: "dd4",
          title: "Dinner 4",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416236/dinner4_cl2cb9.mp4",
          thumbnail: "/thumbnails/dinner4.jpeg",
        },
        {
          id: "dd5",
          title: "Dinner 5",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416243/dinner5_sdzgl3.mp4",
          thumbnail: "/thumbnails/dinner5.jpeg",
        },
        {
          id: "dd6",
          title: "Dinner 6",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416238/dinner6_j4i3mz.mp4",
          thumbnail: "/thumbnails/dinner6.jpeg",
        },
        {
          id: "dd7",
          title: "Dinner 7",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416237/dinner7_xt97d7.mp4",
          thumbnail: "/thumbnails/dinner7.jpeg",
        },
        {
          id: "dd8",
          title: "Dinner 8",
          src: "https://res.cloudinary.com/dqfrutc79/video/upload/v1779416245/dinner8_ruwvno.mp4",
          thumbnail: "/thumbnails/dinner8.jpeg",
        },
      ],
    },
  ],
};

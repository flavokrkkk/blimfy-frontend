export type StickerPack = {
  id: string;
  title: string;
  stickers: Sticker[];
};

export type Sticker = {
  id: string;
  emoji: string;
  imageUrl: string;
  animationUrl?: string;
};

export const customStickerPacks: StickerPack[] = [
  {
    id: "happy_animals",
    title: "Happy Animals",
    stickers: [
      {
        id: "ha1",
        emoji: "🐶",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/animated/32d09648-bafb-48d9-b80c-8d46fba59f72.webp",
      },
      {
        id: "ha2",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/d4199419-659a-4e4e-85b7-e4c4481393ee.webp",
      },
      {
        id: "ha3",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/b7fc7299-5e54-4b11-b5f0-05152e4bc413.webp",
      },
      {
        id: "ha4",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/3de88855-0d47-4c9f-9fa3-afd14d5737b1.webp",
      },
      {
        id: "ha5",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/2cf2f969-ee4a-499b-b7fa-ff6c1ca2b076.webp",
      },
      {
        id: "ha6",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/57aca52d-e611-41cb-909f-66d100af20d5.webp",
      },
      {
        id: "ha7",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/2d8b9c9e-4241-411d-b30e-876a2929e89e.webp",
      },
      {
        id: "ha8",
        emoji: "🐱",
        imageUrl:
          "https://img-11.stickers.cloud/packs/ac0171bb-93e0-4790-848a-e25879b23e75/webp/static/514eaaa6-d7fa-42fa-aa16-f6cf9b5ed2f9.webp",
      },
    ],
  },
  {
    id: "Memes",
    title: "Tech Memes",
    stickers: [
      {
        id: "tm1",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/animated/2540e746-bc70-4754-9342-8ca277977988.webp",
      },
      {
        id: "tm2",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/c5d02e41-bec9-44e5-bb96-5955a24a0ee3.webp",
      },
      {
        id: "tm3",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/9eebb3e7-9c66-4446-a6bf-5237cb823f3c.webp",
      },
      {
        id: "tm4",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/fb1e5ba5-e3e2-455b-a6c5-108e722eca57.webp",
      },
      {
        id: "tm5",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/c1514a24-63ae-4e4f-8867-606ed3311858.webp",
      },
      {
        id: "tm6",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/6bd17371-cae0-4592-99f2-f616a67a877e.webp",
      },
      {
        id: "tm7",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/90709f84-253a-4617-be2f-20274d63bd7d.webp",
      },
      {
        id: "tm8",
        emoji: "💻",
        imageUrl:
          "https://img-07.stickers.cloud/packs/66e33103-5372-43e5-86cf-8942444e2f0b/webp/static/edbff4e1-544e-4ead-8b1b-8fad64f90a0a.webp",
      },
    ],
  },
];

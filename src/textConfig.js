const textConfig = {
  landing: {
    title: "A little note for you, my darling!",
    subtitle: "Hello, my love. I made this little world just for you, to let you know, how much special you are to me,",
    lastLine: "I hope it will make you smile today and sorry for the late wish 💕",
    button: "Click to Begin",
    footer: "Made with ❤️ for you",
    gifDefault: "/src/imgs/intro.gif"
  },

  activity: {
    headerTitle: "Create a Little Card For Me",
    headerSubtitle: "Send this to me later",
    createTitle: "Write a short message",
    placeholder: "Type something sweet...",
    downloadButton: "Download JPG",
    downloadingText: "Preparing...",
    clearButton: "Clear",
    chooseBackgroundLabel: "Choose background",
    pickStickerLabel: "Pick a sticker",
    continueButton: "Continue to Next ✨",
    defaultCardText: "Write a message for me in this card, download it and send to me."
  },

  chillZone: {
    heading: "A Dedicated Playlist For You",
    subheading: "I Hope You'll Like It",
    chooseTrackHint: "Choose a track to start vibing ✨",
    continueButton: "Continue to Next ✨",
    tracks: [
      { id: 1, title: "Dil Cheeze Tujhe Dedi", caption: "You own this heart — dedicated to you 💞" },
      { id: 2, title: "YEH TUNE KYA KIYA ", caption: "Even if the world ends, I'd still find you 🤍" },
      { id: 3, title: "Dil ka Jo Haal hai", caption: "Tu Kaare Dil Bekarar 💞" }
    ]
  },

  cards: {
    heading: "Some Special Cards For You",
    subheading: "Click each card to reveal a special message!",
    tapLabel: "✨ Tap!",
    progress: {
      start: "Start by tapping any card above ✨",
      discovered: (n, total) => `${n} of ${total} messages discovered! Keep exploring 💕`,
      complete: "Amazing! You've discovered all the messages! 🎉"
    },
    popup: {
      title: "All Messages Unlocked!",
      message: "Each message is a piece of my heart that belongs to you forever. ✨",
      openFinal: "Open the Final Letter 💌",
      stay: "Stay here a bit longer"
    },
    cardMessages: [
      "You're my favorite kind of memory — the one that makes me smile without even realizing it. 💖",
      "You don't even have to try — you just make everything around you feel lighter, warmer, better. ✨",
      "The little things you do — your expressions, your laughter, the way you talk — they've all become my favorite details. 🌸"
    ]
  },

  finalLetter: {
    title: "Final Love Letter",
    sealingText: "Sealing your letter...",
    sealButton: "Seal this Letter 💌",
    restartButton: "Restart",
    sealedTitle: "Letter Sealed with Love",
    sealedSubtitle: "I Love You Always",
    typedDefault: "Always Yours 💕",
    experienceAgain: "Experience Again ✨",
    sendKissButton: "Send a Virtual Kiss 💋",
    dateLocale: "en-US",
    // Letter content
    letterGreeting: "My sweetest darling,",
    letterParagraphs: [
      "You're the calm I reach for and the laugh that brightens my day.",
      "I hope this tiny world made you smile — and whispered how much you mean to me.",
      "I'll keep making memories, big and small, always with you.",
      "Forever yours, in every little universe.",
      " thank you to making me this much strong thnak you for everything you have done for me rani my queen ",
      "HAPPY ANNIVERSARY DARLING "
    ],
    sealingNote: "Sealing will finish the experience."
  },

  common: {
    continue: "Continue to Next ✨",
    close: "Close",
    ok: "OK"
  }
};

export default textConfig;
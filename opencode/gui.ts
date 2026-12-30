// KuroLab for OpenCode desktop. Original mascot data with a native Rune companion.
import plugin from "@opencode/plugin"
import ui from "@opencode/ui"


const PETS = [
  {
    "id": "jade-dragon",
    "name": "Jade Dragon",
    "nameVi": "R\u1ed3ng ng\u1ecdc",
    "accent": "#10b981",
    "neutral": "#0a2a1f",
    "bubbleBg": "#0c261ef0",
    "bubbleBorder": "#10b981a6",
    "bubbleText": "#ecfdf5",
    "sparkle": "\u2756",
    "hoverBursts": [
      "\ud83d\udc09",
      "\u2756",
      "\ud83c\udf43",
      "\u2728",
      "\ud83d\udfe2"
    ],
    "typingFx": {
      "particles": [
        "\u2601\ufe0f",
        "\u2601",
        "\ud83d\udca8"
      ],
      "think": "\ud83d\udca8 t\u00edch linh kh\u00ed...",
      "thinkEn": "\ud83d\udca8 gathering qi..."
    },
    "preview": "Ch\u00e2n long h\u1ed9 m\u1ec7nh \ud83d\udc09\u2756",
    "motion": "\ud83d\udc09 Bay l\u01b0\u1ee3n xuy\u00ean qua m\u00e2y l\u1edbn & m\u00e2y nh\u1ecf",
    "quotes": [
      "V\u0169 tr\u1ee5 g\u1eedi t\u00edn hi\u1ec7u: H\u00f4m nay hanh th\u00f4ng l\u1eafm nha \ud83d\udc09",
      "T\u00e2m b\u1ea5t bi\u1ebfn gi\u1eefa d\u00f2ng \u0111\u1eddi v\u1ea1n bi\u1ebfn \u2756",
      "B\u1eaft s\u00f3ng n\u0103ng l\u01b0\u1ee3ng t\u00edch c\u1ef1c 100% lu\u00f4n \u2728",
      "Th\u1edf s\u00e2u m\u1ed9t c\u00e1i, m\u1ecdi chuy\u1ec7n r\u1ed3i s\u1ebd \u1ed5n \u00e1p \ud83c\udf43"
    ]
  },
  {
    "id": "fire-phoenix",
    "name": "Fire Phoenix",
    "nameVi": "Ph\u01b0\u1ee3ng ho\u00e0ng l\u1eeda",
    "accent": "#ec4899",
    "neutral": "#2c0d22",
    "bubbleBg": "#280f23f0",
    "bubbleBorder": "#ec4899a6",
    "bubbleText": "#fdf2f8",
    "sparkle": "\ud83d\udd25",
    "hoverBursts": [
      "\ud83d\udd25",
      "\ud83e\udeb6",
      "\u2728",
      "\ud83d\udc9b",
      "\ud83d\udc96"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udd25",
        "\u2726",
        "\ud83e\udeb6"
      ],
      "think": "\ud83d\udd25 \u1ee7 l\u1eeda...",
      "thinkEn": "\ud83d\udd25 igniting..."
    },
    "preview": "Ni\u1ebft b\u00e0n r\u1ef1c l\u1eeda \ud83d\udd25\ud83e\udeb6",
    "motion": "\ud83d\udd25 S\u1ea3i c\u00e1nh bay qua m\u00e2y l\u1eeda & th\u00e1i d\u01b0\u01a1ng",
    "quotes": [
      "H\u00f4m nay kh\u00ed ch\u1ea5t ng\u00fat tr\u1eddi lu\u00f4n \u0111\u00f3 nha \ud83d\udd25",
      "Ch\u00e1y ph\u1ed1! Kh\u00f4ng ai l\u00e0m l\u1ea1i b\u1ea1n \u0111\u00e2u \ud83e\udeb6",
      "C\u1ee9 t\u1ecfa s\u00e1ng theo c\u00e1ch c\u1ee7a b\u1ea1n \u0111i \u2728",
      "N\u0103ng l\u01b0\u1ee3ng \u0111\u1ec9nh n\u00f3c k\u1ecbch tr\u1ea7n lu\u00f4n! \ud83d\udc96"
    ]
  },
  {
    "id": "space-astronaut",
    "name": "Galaxy Astronaut",
    "nameVi": "Phi h\u00e0nh gia thi\u00ean h\u00e0",
    "accent": "#38bdf8",
    "neutral": "#0b1330",
    "bubbleBg": "#0f172af2",
    "bubbleBorder": "#38bdf8a6",
    "bubbleText": "#f0f9ff",
    "sparkle": "\u2605",
    "hoverBursts": [
      "\ud83d\ude80",
      "\ud83e\ude90",
      "\u2604\ufe0f",
      "\ud83c\udf1f",
      "\ud83d\udcab"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udce1",
        "\u2726",
        "\u2605"
      ],
      "think": "\ud83d\udce1 d\u00f2 s\u00f3ng...",
      "thinkEn": "\ud83d\udce1 scanning..."
    },
    "preview": "Houston, r\u00f5 t\u00edn hi\u1ec7u! \ud83d\ude80",
    "motion": "\ud83e\ude90 B\u1eadt Jetpack bay quanh c\u00e1c h\u00e0nh tinh",
    "quotes": [
      "T\u00edn hi\u1ec7u v\u0169 tr\u1ee5 b\u00e1o: B\u1ea1n s\u1eafp g\u1eb7p chuy\u1ec7n vui \ud83d\ude80",
      "T\u1ea1m tho\u00e1t kh\u1ecfi Tr\u00e1i \u0110\u1ea5t 5 ph\u00fat cho \u0111\u1ee1 \u00e1p l\u1ef1c \ud83e\ude90",
      "\u0110\u1eebng overthinking n\u1eefa, bay chill \u0111i b\u1ea1n \u01a1i \ud83c\udf0c",
      "\u0110\u1eb9p ch\u1ea5n \u0111\u1ed9ng c\u1ea3 d\u1ea3i ng\u00e2n h\u00e0 lu\u00f4n \u2b50"
    ]
  },
  {
    "id": "wise-owl",
    "name": "Ancient Scroll Owl",
    "nameVi": "C\u00fa th\u00f4ng th\u00e1i c\u1ed5 th\u01b0",
    "accent": "#d97706",
    "neutral": "#2a1d0e",
    "bubbleBg": "#f6ebd1f2",
    "bubbleBorder": "#b47832bf",
    "bubbleText": "#2d1805",
    "sparkle": "\u273f",
    "hoverBursts": [
      "\ud83e\udd89",
      "\u9f8d",
      "\u798f",
      "\ud83d\udcdc",
      "\u2728"
    ],
    "typingFx": {
      "particles": [
        "\ud83e\udeb6",
        "\u2712\ufe0f",
        "\u798f"
      ],
      "think": "\ud83d\udcdc tra c\u1ed5 th\u01b0...",
      "thinkEn": "\ud83d\udcdc reading scroll..."
    },
    "preview": "Thi\u00ean c\u01a1 b\u1ea5t kh\u1ea3 l\u1ed9 \ud83d\udcdc",
    "motion": "\ud83e\udd89 Bay qua \u0111\u1ec9nh n\u00fai c\u1ed5 phong & \u0111\u00e8n l\u1ed3ng",
    "quotes": [
      "B\u1ea5m qu\u1ebb h\u00f4m nay: \u0102n ngon ng\u1ee7 k\u1ef9, ti\u1ec1n t\u1ef1 t\u1edbi \ud83d\udcdc",
      "C\u00fa \u0111\u00eam \u0111i\u1ec3m danh! Ng\u1ee7 s\u1edbm \u0111\u01b0\u1ee3c kh\u00f4ng \u0111\u00f3? \ud83e\udd89",
      "Thi\u00ean c\u01a1 m\u00e1ch b\u1ea3o: Ngh\u1ec9 gi\u1ea3i lao 5 ph\u00fat \u0111i \ud83c\udf75",
      "Tr\u00ed tu\u1ec7 v\u00f4 bi\u00ean nh\u01b0ng v\u1eabn th\u00e8m tr\u00e0 s\u1eefa \u2728"
    ]
  },
  {
    "id": "moon-witch",
    "name": "Moonlight Witch",
    "nameVi": "Ph\u00f9 th\u1ee7y \u00e1nh tr\u0103ng",
    "accent": "#a855f7",
    "neutral": "#1f1033",
    "bubbleBg": "#231232f0",
    "bubbleBorder": "#a855f7a6",
    "bubbleText": "#fdf4ff",
    "sparkle": "\u2727",
    "hoverBursts": [
      "\ud83c\udf19",
      "\ud83e\udd87",
      "\u2728",
      "\u2b50",
      "\ud83d\udc9c"
    ],
    "typingFx": {
      "particles": [
        "\u2728",
        "\ud83d\udd2e",
        "\u2b50"
      ],
      "think": "\ud83d\udd2e ni\u1ec7m ch\u00fa...",
      "thinkEn": "\ud83d\udd2e casting spell..."
    },
    "preview": "\u00dam ba la h\u00f3a ph\u00e9p! \ud83c\udf19\u2728",
    "motion": "\ud83c\udf19 C\u01b0\u1ee1i ch\u1ed5i bay qua tr\u0103ng khuy\u1ebft & th\u00e1p c\u1ed5",
    "quotes": [
      "\u00dam ba la! \u0110\u00e1 bay m\u1ecdi mu\u1ed9n phi\u1ec1n \ud83c\udf19",
      "Tr\u1ea3i b\u00e0i Tarot th\u1ea5y h\u00f4m nay b\u1ea1n c\u1ef1c \u0111\u1ecf nha \ud83d\udd2e",
      "Manifest gi\u00e0u sang, b\u00ecnh an, vui v\u1ebb \u2728",
      "Ph\u00e9p thu\u1eadt h\u00f4m nay: U\u1ed1ng n\u01b0\u1edbc l\u00e0 h\u1ebft m\u1ec7t \ud83d\udc9c"
    ]
  },
  {
    "id": "fox-chibi",
    "name": "Chibi Kitsune",
    "nameVi": "H\u1ed3 ly chibi",
    "accent": "#e06030",
    "neutral": "#2a120b",
    "bubbleBg": "#301614f2",
    "bubbleBorder": "#e16941a6",
    "bubbleText": "#fff5eb",
    "sparkle": "\u2726",
    "hoverBursts": [
      "\ud83d\udd25",
      "\ud83c\udf41",
      "\ud83e\udd8a",
      "\u2726",
      "\ud83e\udde1"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udd25",
        "\ud83c\udf41",
        "\u2726"
      ],
      "think": "\ud83e\udd8a b\u00e0y tr\u00f2 g\u00ec \u0111\u00e2y...",
      "thinkEn": "\ud83e\udd8a plotting tricks..."
    },
    "preview": "Kon-kon! C\u00f3 \u0111\u1eadu ph\u1ee5 ko? \ud83e\udd8a",
    "motion": "\u26e9\ufe0f Ph\u00f3ng qua c\u1ed5ng Torii & l\u1eeda h\u1ed3 ly",
    "quotes": [
      "Kon-kon! B\u1ecb m\u00ecnh b\u1ecf b\u00f9a d\u1ec5 th\u01b0\u01a1ng r\u1ed3i \u0111\u00fang kh\u00f4ng? \ud83e\udd8a",
      "Cho xin mi\u1ebfng \u0111\u1eadu ph\u1ee5 r\u00e1n r\u1ed3i n\u00f3i chuy\u1ec7n ti\u1ebfp \ud83c\udf41",
      "C\u01b0\u1eddi l\u00ean m\u1ed9t c\u00e1i cho \u0111\u1eddi n\u00f3 t\u01b0\u01a1i \u0111i n\u00e8 \u2728",
      "B\u00ed k\u00edp vui v\u1ebb: B\u1edbt ngh\u0129 nhi\u1ec1u, \u0103n nhi\u1ec1u l\u00ean \ud83e\udde1"
    ]
  },
  {
    "id": "sakura-bunny",
    "name": "Sakura Mochi Bunny",
    "nameVi": "Th\u1ecf ng\u1ecdc anh \u0111\u00e0o",
    "accent": "#fb7185",
    "neutral": "#2d101e",
    "bubbleBg": "#2e101cf0",
    "bubbleBorder": "#fb7185ad",
    "bubbleText": "#fff1f2",
    "sparkle": "\ud83c\udf38",
    "hoverBursts": [
      "\ud83c\udf38",
      "\ud83d\udc30",
      "\ud83c\udf61",
      "\ud83d\udc97",
      "\ud83c\udf38"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udf38",
        "\ud83c\udf38",
        "\ud83d\udc97"
      ],
      "think": "\ud83c\udf61 th\u00e8m b\u00e1nh qu\u00e1...",
      "thinkEn": "\ud83c\udf61 craving mochi..."
    },
    "preview": "M\u1eddi b\u1ea1n xi\u00ean b\u00e1nh Mochi \ud83c\udf38\ud83c\udf61",
    "motion": "\ud83c\udf38 Nh\u1ea3y l\u00f2 c\u00f2 qua r\u1eebng hoa anh \u0111\u00e0o",
    "quotes": [
      "T\u1eb7ng b\u1ea1n 1 xi\u00ean Mochi ch\u1eefa l\u00e0nh t\u00e2m h\u1ed3n \ud83c\udf38\ud83c\udf61",
      "Xoa \u0111\u1ea7u n\u1eefa \u0111i, n\u1ea1p th\u00eam vitamin d\u1ec5 th\u01b0\u01a1ng \ud83d\udc30",
      "H\u00f4m nay b\u1ea1n x\u1ee9ng \u0111\u00e1ng \u0111\u01b0\u1ee3c c\u01b0ng chi\u1ec1u nha \ud83d\udc96",
      "Nh\u1eb9 nh\u00e0ng nh\u01b0 c\u00e1nh hoa anh \u0111\u00e0o r\u01a1i v\u1eady \u0111\u00f3 \u2728"
    ]
  },
  {
    "id": "ocean-shark",
    "name": "Ocean Shark",
    "nameVi": "C\u00e1 m\u1eadp \u0111\u1ea1i d\u01b0\u01a1ng",
    "accent": "#22d3ee",
    "neutral": "#072638",
    "bubbleBg": "#082230f0",
    "bubbleBorder": "#22d3eea6",
    "bubbleText": "#ecfeff",
    "sparkle": "\ud83e\udee7",
    "hoverBursts": [
      "\ud83e\udd88",
      "\ud83c\udf0a",
      "\ud83e\udee7",
      "\ud83d\udca7",
      "\ud83d\udc1f"
    ],
    "typingFx": {
      "particles": [
        "\ud83e\udee7",
        "\ud83d\udca7",
        "\ud83e\udee7"
      ],
      "think": "\ud83c\udf0a r\u00ecnh m\u1ed3i...",
      "thinkEn": "\ud83c\udf0a circling..."
    },
    "preview": "R\u1ebd s\u00f3ng s\u0103n m\u1ed3i! \ud83e\udd88\ud83c\udf0a",
    "motion": "\ud83e\udd88 V\u00e2y c\u00e1 r\u1ebd s\u00f3ng sau chat r\u1ed3i ph\u00f3ng v\u1ecdt l\u00ean",
    "quotes": [
      "Nh\u00ecn r\u0103ng s\u1eafc v\u1eady th\u00f4i ch\u1ee9 m\u00ecnh hi\u1ec1n kh\u00f4 \u00e0 \ud83e\udd88",
      "L\u1eb7n s\u00e2u qu\u00e1 r\u1ed3i, ngoi l\u00ean h\u00edt th\u1edf ch\u00fat \u0111i \ud83c\udf0a",
      "B\u01a1i ng\u01b0\u1ee3c d\u00f2ng lu\u00f4n, ng\u1ea7u h\u1ebft n\u01b0\u1edbc ch\u1ea5m! \ud83d\udca7",
      "\u0110i bi\u1ec3n ch\u1eefa l\u00e0nh kh\u00f4ng b\u1ea1n \u01a1i? \ud83d\udc1a"
    ]
  },
  {
    "id": "gangster-pawn",
    "name": "Gangster Pawn",
    "nameVi": "Ch\u1ed1t gangster",
    "accent": "#e5e7eb",
    "neutral": "#1c1c1f",
    "bubbleBg": "#0e0e10f2",
    "bubbleBorder": "#e5e7eb9e",
    "bubbleText": "#f9fafb",
    "sparkle": "\u265f",
    "hoverBursts": [
      "\u265f",
      "\ud83d\ude0e",
      "\u265b",
      "\ud83d\udca5",
      "\ud83d\udd2b"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udcb5",
        "\u265f",
        "\ud83d\udca5"
      ],
      "think": "\ud83d\ude0e t\u00ednh n\u01b0\u1edbc c\u1edd...",
      "thinkEn": "\ud83d\ude0e plotting move..."
    },
    "preview": "L\u00ean h\u00e0ng 8 th\u00e0nh Tr\u00f9m! \u265f\ud83d\ude0e",
    "motion": "\ud83d\ude0e Xe c\u1ea7m ch\u00f9y t\u1edbi \u2192 Ch\u1ed1t h\u00f3a H\u1eadu r\u00fat s\u00fang",
    "quotes": [
      "B\u00ecnh t\u0129nh n\u00e0o \u0111\u1ea1i ca, flexing nh\u1eb9 th\u00f4i \ud83d\ude0e",
      "N\u01b0\u1edbc c\u1edd n\u00e0y 10 \u0111i\u1ec3m kh\u00f4ng c\u00f3 nh\u01b0ng \u265f\ufe0f",
      "\u0110\u1ec9nh n\u00f3c, k\u1ecbch tr\u1ea7n, bay ph\u1ea5p ph\u1edbi lu\u00f4n! \u265b",
      "T\u00edn ch\u01b0a \u0111\u1ea1i ca? Out tr\u00ecnh c\u1ea3 b\u00e0n c\u1edd \ud83d\udcbc"
    ]
  },
  {
    "id": "ice-penguin",
    "name": "Glacier Penguin",
    "nameVi": "C\u00e1nh c\u1ee5t b\u0103ng tuy\u1ebft",
    "accent": "#60a5fa",
    "neutral": "#0c1f3d",
    "bubbleBg": "#0c1a30f0",
    "bubbleBorder": "#60a5faad",
    "bubbleText": "#eff6ff",
    "sparkle": "\u2744\ufe0f",
    "hoverBursts": [
      "\u2744\ufe0f",
      "\ud83d\udc27",
      "\u2745",
      "\ud83d\udc8e",
      "\u2744\ufe0f"
    ],
    "typingFx": {
      "particles": [
        "\u2744\ufe0f",
        "\u2745",
        "\u2744\ufe0f"
      ],
      "think": "\ud83e\uddca bu\u1ed1t n\u00e3o qu\u00e1...",
      "thinkEn": "\ud83e\uddca brain freeze..."
    },
    "preview": "Tr\u01b0\u1ee3t b\u0103ng c\u1ef1c m\u00e1t! \u2744\ufe0f\ud83d\udc27",
    "motion": "\ud83e\uddca Tr\u01b0\u1ee3t b\u1ee5ng & nh\u1ea3y qua c\u00e1c t\u1ea3ng b\u0103ng n\u1ed5i",
    "quotes": [
      "B\u00ecnh t\u0129nh n\u00e0o, c\u00e1i \u0111\u1ea7u l\u1ea1nh m\u1edbi l\u00e0m n\u00ean chuy\u1ec7n \u2744\ufe0f\ud83d\udc27",
      "Tr\u01b0\u1ee3t b\u0103ng v\u00e8o v\u00e8o b\u1ecf l\u1ea1i \u00e2u lo ph\u00eda sau \ud83e\uddca",
      "M\u00e1t l\u1ea1nh s\u1ea3ng kho\u00e1i, h\u1ebft stress ngay l\u1eadp t\u1ee9c \u2728",
      "Cho xin con c\u00e1 h\u1ed3i l\u00e0m \u0111\u1ed9ng l\u1ef1c \u0111i b\u1ea1n \u01a1i \ud83d\udc1f"
    ]
  },
  {
    "id": "ai-robot",
    "name": "Minimalist AI Bot",
    "nameVi": "Robot AI t\u1ed1i gi\u1ea3n",
    "accent": "#94a3b8",
    "neutral": "#1a1b1f",
    "bubbleBg": "#1c1c20eb",
    "bubbleBorder": "#ffffff59",
    "bubbleText": "#f8fafc",
    "sparkle": "\u2727",
    "hoverBursts": [
      "\ud83e\udd16",
      "\u25c7",
      "\u26a1",
      "\u2727",
      "\ud83d\udca0"
    ],
    "typingFx": {
      "particles": [
        "01",
        "10",
        "\u26a1"
      ],
      "think": "Analyzing \u2593\u2593\u2591\u2591",
      "thinkEn": "Analyzing \u2593\u2593\u2591\u2591",
      "mono": true
    },
    "preview": "B\u00edp b\u00edp! H\u1ec7 th\u1ed1ng s\u1eb5n s\u00e0ng \ud83e\udd16",
    "motion": "\ud83e\udd16 L\u01b0\u1edbt v\u00e1n t\u1eeb tr\u01b0\u1eddng qua c\u1ed5ng Hologram",
    "quotes": [
      "B\u00edp b\u00edp! Qu\u00e9t th\u1ea5y \u0111\u1ed9 \u0111\u00e1ng y\u00eau v\u01b0\u1ee3t ng\u01b0\u1ee1ng 999% \ud83e\udd16",
      "C\u1ea3nh b\u00e1o: B\u1ea1n c\u1ea7n n\u1ea1p ngay 1 ly n\u01b0\u1edbc l\u1ecdc \ud83d\udca7",
      "Ch\u1ebf \u0111\u1ed9 th\u01b0 gi\u00e3n \u0111\u00e3 k\u00edch ho\u1ea1t \u2014 chill th\u00f4i \u26a1",
      "H\u1ec7 th\u1ed1ng x\u00e1c nh\u1eadn: H\u00f4m nay b\u1ea1n r\u1ea5t tuy\u1ec7t \u2728"
    ]
  },
  {
    "id": "black-cat",
    "name": "Midnight Cat",
    "nameVi": "M\u00e8o than",
    "accent": "#f5a623",
    "neutral": "#1d1a17",
    "bubbleBg": "#1c1816f2",
    "bubbleBorder": "#f5a623a6",
    "bubbleText": "#fff7ed",
    "sparkle": "\u2726",
    "hoverBursts": [
      "\ud83d\udc3e",
      "\ud83d\udc1f",
      "\u2728",
      "\ud83d\udc9b",
      "\ud83d\udc3e"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udc3e",
        "\ud83d\udc3e",
        "\u2726"
      ],
      "think": "\ud83d\udc3e r\u00ecnh ch\u1ea5m \u0111\u1ecf...",
      "thinkEn": "\ud83d\udc3e laser target..."
    },
    "preview": "Meow~ \u0110\u01b0a c\u00e1 kh\u00f4 \u0111\u00e2y \ud83d\udc3e\ud83d\udc1f",
    "motion": "\ud83d\udc3e Nh\u1ea3y tr\u00ean m\u00e1i nh\u00e0 \u0111\u00eam tr\u0103ng & cu\u1ed9n len",
    "quotes": [
      "Meow~ Ho\u00e0ng th\u01b0\u1ee3ng cho ph\u00e9p sen xoa th\u00eam c\u00e1i n\u1eefa \ud83d\udc3e",
      "Pate \u0111\u00e2u? Kh\u00f4ng c\u00f3 pate \u0111\u1eebng h\u00f2ng n\u1ef1ng \ud83d\udc1f",
      "T\u1ea7m n\u00e0y ch\u1ec9 c\u00f3 ng\u1ee7 l\u00e0 ch\u00e2n \u00e1i... \ud83c\udf19",
      "Nh\u00ecn g\u00ec m\u00e0 nh\u00ecn, d\u1ec5 th\u01b0\u01a1ng qu\u00e1 h\u1ea3? \ud83d\udda4"
    ]
  },
  {
    "id": "noel-snowman",
    "name": "Christmas Snowman",
    "nameVi": "Ng\u01b0\u1eddi tuy\u1ebft Gi\u00e1ng Sinh",
    "accent": "#ef4444",
    "neutral": "#240c11",
    "bubbleBg": "#220e12f0",
    "bubbleBorder": "#f87171b8",
    "bubbleText": "#fff5f5",
    "sparkle": "\ud83c\udf84",
    "hoverBursts": [
      "\u26c4",
      "\ud83c\udf84",
      "\ud83c\udf81",
      "\u2744\ufe0f",
      "\ud83d\udd14"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udd14",
        "\u2744\ufe0f",
        "\ud83c\udf81"
      ],
      "think": "\ud83c\udf81 g\u00f3i qu\u00e0 n\u00e0o...",
      "thinkEn": "\ud83c\udf81 wrapping gifts..."
    },
    "preview": "Ho Ho Ho! Ph\u00e1t qu\u00e0 th\u00f4i \u26c4\ud83c\udf84",
    "motion": "\ud83c\udf84 C\u01b0\u1ee1i tu\u1ea7n l\u1ed9c ph\u00e1t qu\u00e0 qua r\u1eebng th\u00f4ng Noel",
    "quotes": [
      "L\u1ea1nh th\u1ebf n\u00e0y ch\u1ec9 mu\u1ed1n tr\u00f9m ch\u0103n nghe nh\u1ea1c \u26c4\u2744\ufe0f",
      "\u00d4ng gi\u00e0 Noel b\u1ea3o n\u0103m nay b\u1ea1n ngoan l\u1eafm \ud83c\udf81",
      "Tuy\u1ebft r\u01a1i r\u1ed3i, b\u1eadt b\u00e0i nh\u1ea1c chill chill \u0111i \ud83c\udf84",
      "Slay h\u1ebft m\u00f9a \u0111\u00f4ng n\u00e0y lu\u00f4n nha! \u2728"
    ]
  },
  {
    "id": "tet-lion",
    "name": "Lunar New Year Lion",
    "nameVi": "K\u1ef3 L\u00e2n M\u00faa T\u1ebft",
    "accent": "#f59e0b",
    "neutral": "#2d080a",
    "bubbleBg": "#2e0a0ef2",
    "bubbleBorder": "#facc15c7",
    "bubbleText": "#fef9c3",
    "sparkle": "\ud83e\udde7",
    "hoverBursts": [
      "\ud83e\udd81",
      "\ud83e\udde7",
      "\ud83c\udf3c",
      "\ud83e\ude99",
      "\ud83c\udfee"
    ],
    "typingFx": {
      "particles": [
        "\ud83e\udd41",
        "\ud83e\ude99",
        "\ud83e\udde7"
      ],
      "think": "\ud83e\udde7 xin l\u00ec x\u00ec...",
      "thinkEn": "\ud83e\udde7 lucky money..."
    },
    "preview": "T\u00f9ng dinh dinh! H\u00e1i L\u1ed9c \ud83e\udde7\ud83e\udd81",
    "motion": "\ud83e\udd81 Nh\u1ea3y Mai Hoa Thung h\u00e1i L\u1ed9c & ph\u00e1o T\u1ebft",
    "quotes": [
      "T\u00f9ng dinh dinh! N\u0103m nay ph\u00e1t t\u00e0i ph\u00e1t l\u1ed9c nha \ud83e\udde7\ud83e\udd81",
      "L\u00ec x\u00ec tinh th\u1ea7n: Ch\u00fac b\u1ea1n l\u00fac n\u00e0o c\u0169ng r\u1ee7ng r\u1ec9nh \ud83e\ude99",
      "V\u00eda gi\u00e0u sang \u0111ang t\u1edbi g\u1ea7n l\u1eafm r\u1ed3i \u0111\u00f3 \u2728",
      "Vui nh\u01b0 tr\u1ea9y h\u1ed9i, b\u1ecf h\u1ebft chuy\u1ec7n c\u0169 \u0111i nha \ud83c\udfee"
    ]
  },
  {
    "id": "code-cat",
    "name": "Hacker Code Cat",
    "nameVi": "M\u00e8o Code d\u1ea1o",
    "accent": "#22c55e",
    "neutral": "#0d1117",
    "bubbleBg": "#0d1117f2",
    "bubbleBorder": "#22c55ea6",
    "bubbleText": "#e6edf3",
    "sparkle": "</>",
    "hoverBursts": [
      "\ud83d\udc1b",
      "\ud83d\udcbb",
      "\u2615",
      "\u2713",
      "\ud83d\udc31"
    ],
    "typingFx": {
      "particles": [
        ";",
        "{ }",
        "</>",
        "=>"
      ],
      "think": "\u2615 compiling...",
      "thinkEn": "\u2615 compiling...",
      "mono": true
    },
    "preview": "Code m\u01b0\u1ee3t 0 Bug! \ud83d\udcbb\ud83d\udc1b",
    "motion": "\ud83d\udc1b C\u01b0\u1ee1i con tr\u1ecf chu\u1ed9t \u0111i b\u1eaft bug",
    "quotes": [
      "\u0110\u1eebng \u0111\u1ee5ng, \u0111ang fix bug c\u1ef1c c\u0103ng! \ud83d\udc1b",
      "Code 1 ti\u1ebfng, u\u1ed1ng c\u00e0 ph\u00ea 2 ti\u1ebfng \u2615",
      "Commit nh\u1ecf cho \u0111\u1eddi \u0111\u1ee1 kh\u1ed5 nha \ud83d\udcbb",
      "Ch\u1ea1y \u0111\u01b0\u1ee3c r\u1ed3i \u0111\u1eebng \u0111\u1ee5ng v\u00e0o n\u1eefa! \u2728"
    ]
  },
  {
    "id": "pixel-knight",
    "name": "8-Bit Pixel Knight",
    "nameVi": "Pixel Hi\u1ec7p S\u0129 8-bit",
    "accent": "#facc15",
    "neutral": "#15193b",
    "bubbleBg": "#12162ef2",
    "bubbleBorder": "#facc15b8",
    "bubbleText": "#fef9c3",
    "sparkle": "\ud83e\ude99",
    "hoverBursts": [
      "\ud83d\udde1\ufe0f",
      "\ud83e\ude99",
      "\ud83d\udee1\ufe0f",
      "+100",
      "\u2b50"
    ],
    "typingFx": {
      "particles": [
        "+1",
        "\ud83e\ude99",
        "\u2694\ufe0f"
      ],
      "think": "\ud83d\udd79\ufe0f LV.1...",
      "thinkEn": "\ud83d\udd79\ufe0f LV.1...",
      "mono": true
    },
    "preview": "INSERT COIN \u2022 1UP! \ud83d\udde1\ufe0f\ud83e\ude99",
    "motion": "\ud83d\udde1\ufe0f Nh\u1ea3y qua \u1ed1ng n\u01b0\u1edbc & c\u1ee5ng g\u1ea1ch r\u01a1i xu v\u00e0ng",
    "quotes": [
      "+100 H\u00e0o quang nh\u00e2n v\u1eadt ch\u00ednh! \u2728",
      "B\u1ea5m th\u00eam c\u00e1i n\u1eefa l\u00e0 m\u1edf kh\u00f3a skill \u1ea9n \u0111\u00f3 \ud83d\udde1\ufe0f",
      "H\u1ebft mana r\u1ed3i, n\u1ea1p ly tr\u00e0 s\u1eefa \u0111i b\u1ea1n \u01a1i \ud83e\uddcb",
      "\u0110\u1ec9nh c\u1ee7a ch\u00f3p! +1UP cho t\u00e2m tr\u1ea1ng h\u00f4m nay \ud83e\ude99"
    ]
  },
  {
    "id": "cloud-whale",
    "name": "Sunset Cloud Whale",
    "nameVi": "C\u00e1 Voi M\u00e2y",
    "accent": "#f472b6",
    "neutral": "#1e1b4b",
    "bubbleBg": "#20163af0",
    "bubbleBorder": "#f472b6ad",
    "bubbleText": "#fdf2f8",
    "sparkle": "\u2601\ufe0f",
    "hoverBursts": [
      "\ud83d\udc0b",
      "\ud83c\udf08",
      "\u2601\ufe0f",
      "\ud83e\udee7",
      "\u2728"
    ],
    "typingFx": {
      "particles": [
        "\u2601\ufe0f",
        "\u266a",
        "\ud83e\udee7"
      ],
      "think": "\ud83c\udf08 ng\u00e2n nga...",
      "thinkEn": "\ud83c\udf08 humming..."
    },
    "preview": "C\u01b0\u1ee1i m\u00e2y tr\u00f4i ho\u00e0ng h\u00f4n \ud83d\udc0b\ud83c\udf08",
    "motion": "\ud83d\udc0b B\u01a1i gi\u1eefa \u0111\u1ea3o n\u1ed5i ho\u00e0ng h\u00f4n & qu\u1eaby \u0111u\u00f4i t\u1ea1o m\u00e2y",
    "quotes": [
      "Th\u1ea3 tr\u00f4i h\u1ebft mu\u1ed9n phi\u1ec1n l\u00ean \u0111\u00e1m m\u00e2y h\u1ed3ng n\u00e0o \ud83d\udc0b\u2601\ufe0f",
      "Ho\u00e0ng h\u00f4n \u0111\u1eb9p qu\u00e1, d\u1eebng l\u1ea1i ng\u1eafm 1 ch\u00fat nh\u00e9 \ud83c\udf08",
      "C\u1ee9 ch\u1eadm l\u1ea1i th\u00f4i, kh\u00f4ng c\u1ea7n v\u1ed9i \u0111\u00e2u b\u1ea1n \u01a1i \u2728",
      "M\u01a1 m\u1ed9ng x\u00edu cho cu\u1ed9c \u0111\u1eddi th\u00eam th\u01a1 nha \ud83d\udc96"
    ]
  },
  {
    "id": "halloween-pumpkin",
    "name": "Halloween Pumpkin",
    "nameVi": "B\u00ed Ng\u00f4 Ma Tr\u01a1i",
    "accent": "#f97316",
    "neutral": "#1e0b2b",
    "bubbleBg": "#220e1cf2",
    "bubbleBorder": "#f97316b8",
    "bubbleText": "#fff7ed",
    "sparkle": "\ud83c\udf83",
    "hoverBursts": [
      "\ud83c\udf83",
      "\ud83d\udc7b",
      "\ud83c\udf6c",
      "\ud83e\udd87",
      "\ud83c\udf6d"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udf6c",
        "\ud83d\udc7b",
        "\ud83c\udf6d"
      ],
      "think": "\ud83d\udc7b gh\u1eb9o ai gi\u1edd...",
      "thinkEn": "\ud83d\udc7b spooky vibes..."
    },
    "preview": "Cho k\u1eb9o hay b\u1ecb gh\u1eb9o! \ud83c\udf83\ud83c\udf6c",
    "motion": "\ud83c\udf83 M\u1edf n\u1eafp \u0111\u1ea7u ma con th\u1ea3 k\u1eb9o & bay d\u01b0\u1edbi tr\u0103ng m\u00e1u",
    "quotes": [
      "BOO! H\u1ebft h\u1ed3n ch\u01b0a? Cho xin vi\u00ean k\u1eb9o \u0111i \ud83c\udf83\ud83c\udf6c",
      "Kh\u00f4ng cho k\u1eb9o l\u00e0 m\u00ecnh gi\u1eadn th\u1eadt \u0111\u00f3 nha \ud83d\udc7b",
      "\u0110\u00eam nay ch\u01a1i t\u1edbi b\u1ebfn lu\u00f4n, s\u1ee3 g\u00ec ma! \ud83e\udd87",
      "B\u00ed ng\u00f4 nh\u01b0ng kh\u00f4ng h\u1ec1 ng\u1ed1 \u0111\u00e2u nha \u2728"
    ]
  },
  {
    "id": "midautumn-carp",
    "name": "Mid-Autumn Lantern Carp",
    "nameVi": "C\u00e1 Ch\u00e9p Trung Thu",
    "accent": "#fbbf24",
    "neutral": "#28110c",
    "bubbleBg": "#2a120cf0",
    "bubbleBorder": "#fbbf24bf",
    "bubbleText": "#fef9c3",
    "sparkle": "\ud83c\udfee",
    "hoverBursts": [
      "\ud83c\udfee",
      "\ud83e\udd6e",
      "\ud83c\udf15",
      "\u2b50",
      "\ud83d\udc1f"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udfee",
        "\u2b50",
        "\ud83e\udd6e"
      ],
      "think": "\ud83e\udd6e nh\u00e2n th\u1eadp c\u1ea9m...",
      "thinkEn": "\ud83e\udd6e mooncake time..."
    },
    "preview": "R\u01b0\u1edbc \u0111\u00e8n v\u01b0\u1ee3t V\u0169 M\u00f4n! \ud83c\udfee\ud83c\udf15",
    "motion": "\ud83c\udfee \u0102n b\u00e1nh n\u01b0\u1edbng & v\u01b0\u1ee3t V\u0169 M\u00f4n d\u01b0\u1edbi tr\u0103ng r\u1eb1m",
    "quotes": [
      "B\u00e1nh n\u01b0\u1edbng th\u1eadp c\u1ea9m hay \u0111\u1eadu xanh, ch\u1ecdn nhanh! \ud83e\udd6e",
      "Tr\u0103ng tr\u00f2n qu\u00e1, \u0111i r\u01b0\u1edbc \u0111\u00e8n th\u00f4i b\u1ea1n \u01a1i \ud83c\udfee\ud83c\udf15",
      "C\u00e1 ch\u00e9p s\u1eafp h\u00f3a r\u1ed3ng r\u1ed3i, c\u1ed1 l\u00ean nha \u2728",
      "Ch\u00fac b\u1ea1n m\u1ed9t \u0111\u00eam tr\u0103ng th\u1eadt \u1ea5m \u00e1p \ud83d\udc9b"
    ]
  },
  {
    "id": "valentine-cupid",
    "name": "Valentine Cupid",
    "nameVi": "Ti\u1ec3u Th\u1ea7n Cupid",
    "accent": "#f43f5e",
    "neutral": "#2e0d1d",
    "bubbleBg": "#2e0e1af0",
    "bubbleBorder": "#f43f5eb8",
    "bubbleText": "#fff1f2",
    "sparkle": "\ud83d\udc98",
    "hoverBursts": [
      "\ud83d\udc98",
      "\ud83d\udc8c",
      "\ud83d\udc95",
      "\ud83c\udf39",
      "\u2728"
    ],
    "typingFx": {
      "particles": [
        "\ud83d\udc98",
        "\ud83d\udc8c",
        "\ud83d\udc95"
      ],
      "think": "\ud83d\udc8c vi\u1ebft th\u01b0 t\u00ecnh...",
      "thinkEn": "\ud83d\udc8c sealing love..."
    },
    "preview": "Nh\u1eafm tr\u00fang tim b\u1ea1n r\u1ed3i! \ud83d\udc98",
    "motion": "\ud83d\udc98 D\u00e1n tim h\u1ed3ng & bay l\u01b0\u1ee3n gi\u1eefa m\u00e2y k\u1eb9o b\u00f4ng",
    "quotes": [
      "Piu piu! B\u1eafn tr\u00fang tim b\u1ea1n r\u1ed3i nha \ud83d\udc98",
      "T\u1ef1 y\u00eau b\u1ea3n th\u00e2n tr\u01b0\u1edbc, m\u1ecdi \u0111i\u1ec1u t\u1ed1t \u0111\u1eb9p t\u1ef1 t\u1edbi \ud83c\udf39",
      "Ng\u1ecdt h\u01a1n c\u1ea3 socola lu\u00f4n \u0111\u00f3 bi\u1ebft kh\u00f4ng? \ud83d\udc8c",
      "H\u00f4m nay tim b\u1ea1n \u0111\u1eadp nh\u1ecbp vui v\u1ebb l\u1eafm nha \ud83d\udc95"
    ]
  },
  {
    "id": "summer-corgi",
    "name": "Summer Beach Corgi",
    "nameVi": "Corgi M\u00f9a H\u00e8",
    "accent": "#06b6d4",
    "neutral": "#082f3c",
    "bubbleBg": "#08262ef0",
    "bubbleBorder": "#06b6d4b8",
    "bubbleText": "#ecfeff",
    "sparkle": "\ud83c\udfd6\ufe0f",
    "hoverBursts": [
      "\ud83c\udfd6\ufe0f",
      "\ud83e\udd65",
      "\ud83e\udd80",
      "\ud83c\udf3a",
      "\ud83c\udf0a"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udfd6\ufe0f",
        "\ud83d\udc1a",
        "\ud83e\udd80"
      ],
      "think": "\ud83e\udd65 chill ch\u00fat \u0111\u00e3...",
      "thinkEn": "\ud83e\udd65 beach mode..."
    },
    "preview": "Aloha! L\u01b0\u1edbt s\u00f3ng u\u1ed1ng d\u1eeba \ud83c\udfd6\ufe0f\ud83e\udd65",
    "motion": "\ud83c\udfd6\ufe0f U\u1ed1ng d\u1eeba b\u1ecb cua k\u1eb9p & l\u01b0\u1edbt v\u00e1n s\u00f3ng bi\u1ec3n",
    "quotes": [
      "Aloha! X\u00e1ch balo l\u00ean \u0111i bi\u1ec3n th\u00f4i n\u00e0o \ud83c\udfd6\ufe0f\ud83e\udd65",
      "U\u1ed1ng mi\u1ebfng d\u1eeba t\u01b0\u01a1i cho h\u1ea1 nhi\u1ec7t \u0111i b\u1ea1n \u01a1i \u2600\ufe0f",
      "S\u00f3ng \u0111\u00e1nh t\u1ee5t h\u1ebft m\u1ec7t m\u1ecfi lu\u00f4n! \ud83c\udf0a\ud83d\udc36",
      "M\u00f9a h\u00e8 r\u1ef1c r\u1ee1, c\u1ee9 bung x\u00f5a h\u1ebft m\u00ecnh \u0111i \ud83c\udf3a"
    ]
  },
  {
    "id": "onsen-capybara",
    "name": "Onsen Capybara",
    "nameVi": "Capybara su\u1ed1i n\u01b0\u1edbc n\u00f3ng",
    "accent": "#fb923c",
    "neutral": "#271a12",
    "bubbleBg": "#2a1a10f0",
    "bubbleBorder": "#fb923cad",
    "bubbleText": "#fff7ed",
    "sparkle": "\ud83c\udf4a",
    "hoverBursts": [
      "\ud83c\udf4a",
      "\u2668\ufe0f",
      "\ud83c\udf8b",
      "\ud83d\udca7",
      "\u2728"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udf4a",
        "\u2668\ufe0f",
        "\ud83d\udca7"
      ],
      "think": "\u2668\ufe0f ng\u00e2m n\u01b0\u1edbc n\u00f3ng ch\u00fat...",
      "thinkEn": "\u2668\ufe0f soaking in peace..."
    },
    "preview": "Ng\u00e2m su\u1ed1i n\u00f3ng, chill h\u1ebft n\u1ea5c! \ud83c\udf4a\u2668\ufe0f",
    "motion": "\ud83c\udf4a Tr\u00f4i b\u1ed3ng b\u1ec1nh su\u1ed1i n\u01b0\u1edbc n\u00f3ng & qu\u00fdt yuzu",
    "quotes": [
      "\u0110\u1eddi c\u00f3 bi\u1ebfn c\u0169ng m\u1eb7c, c\u1ee9 ng\u00e2m su\u1ed1i n\u01b0\u1edbc n\u00f3ng \u0111\u00e3 \ud83c\udf4a\u2668\ufe0f",
      "B\u1ed9 tr\u01b0\u1edfng b\u1ed9 b\u00ecnh t\u0129nh xin ch\u00e0o b\u1ea1n nha \ud83e\udd0e",
      "\u0110\u1ed9i tr\u00e1i qu\u00fdt l\u00ean \u0111\u1ea7u l\u00e0 m\u1ecdi \u00e1p l\u1ef1c t\u1ef1 tan bi\u1ebfn \ud83c\udf8b",
      "Capybara kh\u00f4ng v\u1ed9i, b\u1ea1n c\u0169ng \u0111\u1eebng v\u1ed9i nha \u2728"
    ]
  },
  {
    "id": "matcha-panda",
    "name": "Matcha Panda",
    "nameVi": "G\u1ea5u tr\u00fac Matcha",
    "accent": "#84cc16",
    "neutral": "#122410",
    "bubbleBg": "#142610f0",
    "bubbleBorder": "#84cc16ad",
    "bubbleText": "#f7fee7",
    "sparkle": "\ud83c\udf75",
    "hoverBursts": [
      "\ud83c\udf75",
      "\ud83d\udc3c",
      "\ud83c\udf8b",
      "\ud83e\uddcb",
      "\u2728"
    ],
    "typingFx": {
      "particles": [
        "\ud83c\udf75",
        "\ud83e\uddcb",
        "\ud83c\udf43"
      ],
      "think": "\ud83e\uddcb nhai tr\u00e2n ch\u00e2u \u0111\u00e3...",
      "thinkEn": "\ud83e\uddcb chewing boba..."
    },
    "preview": "Tr\u00e0 s\u1eefa matcha b\u00e9o ng\u1eady \u0111\u00e2y! \ud83c\udf75\ud83d\udc3c",
    "motion": "\ud83c\udf75 L\u0103n tr\u00f2n r\u1eebng tr\u00fac \u00f4m ly tr\u00e0 s\u1eefa matcha",
    "quotes": [
      "G\u00ec ch\u1ee9 thi\u1ebfu tr\u00e0 s\u1eefa matcha l\u00e0 kh\u00f4ng ch\u1ecbu \u0111\u01b0\u1ee3c \u0111\u00e2u \ud83c\udf75\ud83e\uddcb",
      "M\u1eddi b\u1ea1n xi\u00ean b\u00e1nh mochi cho \u0111\u1ee1 t\u1ee5t mood n\u00e8 \ud83d\udc3c\ud83c\udf61",
      "\u0110\u1eddi c\u00f3 \u0111\u1eafng th\u00ec th\u00eam \u00edt kem cheese cho ng\u1ecdt \ud83c\udf3f",
      "Ngh\u1ec9 5 ph\u00fat nhai tr\u00e2n ch\u00e2u \u0111i, x\u1ee9ng \u0111\u00e1ng m\u00e0! \u2728"
    ]
  },
  {
    "id": "saigon-coffee",
    "name": "Lac Bird Coffee \u2605",
    "nameVi": "Chim L\u1ea1c C\u00e0 Ph\u00ea \u2605",
    "accent": "#f59e0b",
    "neutral": "#2a1412",
    "bubbleBg": "#2a1210f2",
    "bubbleBorder": "#fb7185b2",
    "bubbleText": "#fef3c7",
    "sparkle": "\u2600\ufe0f",
    "hoverBursts": [
      "\u2615",
      "\u2600\ufe0f",
      "\ud83d\udca8",
      "\u2728",
      "\ud83c\udfee"
    ],
    "typingFx": {
      "particles": [
        "\u2615",
        "\ud83d\udca8",
        "\u2600\ufe0f"
      ],
      "think": "\u2615 \u0111\u1ee3i phin nh\u1ecf gi\u1ecdt, l\u00e0m bi \u0111\u00e3...",
      "thinkEn": "\u2615 waiting for phin drip..."
    },
    "preview": "L\u00e0m ly s\u1eefa \u0111\u00e1, r\u00edt bi thu\u1ed1c l\u00e0o! \u2615\ud83d\udca8",
    "motion": "\u2615 Chim L\u1ea1c Vi\u1ec7t Nam u\u1ed1ng c\u00e0 ph\u00ea phin & r\u00edt bi thu\u1ed1c l\u00e0o",
    "quotes": [
      "Ch\u00edu~ L\u00e0m ly n\u00e2u \u0111\u00e1 ng\u1ed3i v\u1ec9a h\u00e8 ng\u1eafm ph\u1ed1 n\u00e0o \u2615\u2600\ufe0f",
      "Phin nh\u1ecf gi\u1ecdt ch\u1eadm, vi\u1ec7c g\u00ec ph\u1ea3i v\u1ed9i b\u1ea1n \u01a1i! \ud83d\udca8",
      "Chi\u1ec1u nay ra tr\u00e0 \u0111\u00e1 h\u01b0\u1edbng d\u01b0\u01a1ng chill h\u1ebft n\u1ea5c nha \ud83c\udf3b",
      "\u0110\u1eadm \u0111\u00e0 chu\u1ea9n gu, n\u0103ng l\u01b0\u1ee3ng tr\u00e0n \u0111\u1ea7y c\u1ea3 ng\u00e0y \u2728"
    ]
  }
]

const CHIME_WAV = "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"

const ORIGINALS = ["idle", "pet", "typing", "thinking", "done", "action"]
const EXPRESSIONS = "sleepy love surprised angry giggle shy sad scared smug excited confused deadpan wink chill focused troll dizzy victory error hungry loading bored curious sneeze".split(" ")
const ACTIONS = "walk run tiptoe skate jump patrol fly cloud-ride jetpack broom surf hover teleport portal wormhole glitch rocket fall".split(" ")
const CATEGORIES = [
  { id: "pets", label: "Linh v\u1eadt", count: PETS.length },
  { id: "originals", label: "G\u1ed1c", states: ORIGINALS },
  { id: "expressions", label: "Bi\u1ec3u c\u1ea3m", states: EXPRESSIONS },
  { id: "actions", label: "H\u00e0nh \u0111\u1ed9ng", states: ACTIONS },
]
const STATE_LABELS = {
  idle: "\u0110\u1ee9ng ch\u1edd", pet: "Vu\u1ed1t ve", typing: "G\u00f5 ph\u00edm", thinking: "Suy ngh\u0129",
  done: "Ho\u00e0n th\u00e0nh", action: "M\u00e0n di\u1ec5n g\u1ed1c", sleepy: "Ng\u1ee7 g\u1eadt", love: "Th\u1ea3 tim",
  surprised: "Gi\u1eadt m\u00ecnh", angry: "T\u1ee9c gi\u1eadn", giggle: "C\u01b0\u1eddi kh\u00fac kh\u00edch", shy: "Ng\u01b0\u1ee3ng",
  sad: "Bu\u1ed3n", scared: "S\u1ee3 h\u00e3i", smug: "\u0110\u1eafc \u00fd", excited: "Ph\u1ea5n kh\u00edch", confused: "B\u1ed1i r\u1ed1i",
  deadpan: "T\u1ec9nh queo", wink: "Nh\u00e1y m\u1eaft", chill: "Th\u01b0 gi\u00e3n", focused: "T\u1eadp trung",
  troll: "Tr\u00eau ch\u1ecdc", dizzy: "Ch\u00f3ng m\u1eb7t", victory: "\u0102n m\u1eebng", error: "G\u1eb7p l\u1ed7i", hungry: "\u0110\u00f3i b\u1ee5ng",
  loading: "\u0110ang ch\u1edd", bored: "Ch\u00e1n", curious: "T\u00f2 m\u00f2", sneeze: "H\u1eaft h\u01a1i",
  walk: "\u0110i b\u1ed9", run: "Ch\u1ea1y", tiptoe: "Nh\u00f3n ch\u00e2n", skate: "Tr\u01b0\u1ee3t v\u00e1n", jump: "Nh\u1ea3y",
  patrol: "\u0110i tu\u1ea7n", fly: "Bay", "cloud-ride": "C\u01b0\u1ee1i m\u00e2y", jetpack: "Ba l\u00f4 ph\u1ea3n l\u1ef1c",
  broom: "C\u01b0\u1ee1i ch\u1ed5i", surf: "L\u01b0\u1edbt s\u00f3ng", hover: "L\u01a1 l\u1eedng", teleport: "D\u1ecbch chuy\u1ec3n qua h\u1ed1 \u0111en",
  portal: "C\u1ed5ng xo\u00e1y", wormhole: "Xuy\u00ean l\u1ed7 s\u00e2u", glitch: "Nhi\u1ec5u h\u00ecnh", rocket: "Ph\u00f3ng t\u00ean l\u1eeda", fall: "R\u01a1i t\u1ef1 do",
}
const SKITS = [
  { state: "walk", seconds: 2.5 }, { state: "cloud-ride", seconds: 4.2 },
  { state: "fly", seconds: 4 }, { state: "teleport", seconds: 3.6 },
  { state: "glitch", seconds: 3.6 }, { state: "victory", seconds: 4.8 },
]
const DEFAULT_PET = "fox-chibi"
const DEFAULT_SIZE = 118
const SIZES = [92, 118, 150]
const PET_BY_ID = {}
for (const pet of PETS) PET_BY_ID[pet.id] = pet

function themePetId(theme) {
  if (!theme) return null
  if (theme.id && theme.id.startsWith("kurolab:")) {
    const id = theme.id.slice("kurolab:".length)
    if (PET_BY_ID[id]) return id
  }
  for (const pet of PETS) {
    if (theme.name === "KuroLab " + pet.name) return pet.id
  }
  return null
}

function sessionPhase(session) {
  if (!session) return "idle"
  if (session.status === "error") return "error"
  if (session.status === "waiting-question" || session.status === "waiting-permission") return "loading"
  if (session.busy || session.status === "busy") return "thinking"
  return "idle"
}

function sessionKey(session) {
  return session ? session.serverId + ":" + session.id : ""
}

export default plugin.defineWindow((ctx) => {
  const Store = ctx.GetService("Store")
  const Theme = ctx.GetService("Theme")
  const Sessions = ctx.GetService("Sessions")
  const Composer = ctx.GetService("Composer")
  const Images = ctx.GetService("Images")
  const Dialog = ctx.GetService("Dialog")
  const Layout = ctx.GetService("Layout")
  const Popover = ctx.GetService("Popover")
  const App = ctx.GetService("App")
  let Audio = null
  try { Audio = ctx.GetService("Audio") } catch (error) {}
  const changed = ctx.CreateSignal()
  const selectedPet = Store.Value("pet", DEFAULT_PET)
  const manual = Store.Value("manual", false)
  const position = Store.Value("pos", { x: 0, y: 0 })
  const enabled = Store.Value("enabled", true)
  const animated = Store.Value("animated", true)
  const skitsEnabled = Store.Value("skit", true)
  const sound = Store.Value("sound", true)
  const petSize = Store.Value("size", DEFAULT_SIZE)

  const timers = {}
  const initialSession = Sessions.Routed()
  let route = sessionKey(initialSession)
  let phase = sessionPhase(initialSession)
  let startedAt = phase === "thinking" ? Date.now() : 0
  let done = false
  let typing = false
  let hovered = false
  let petting = false
  let forced = ""
  let skit = ""
  let nextSkit = 0
  let nextQuote = 0
  let speech = ""
  let tab = "pets"
  let lastDragAt = 0
  let drag = null
  let viewport = null
  let pos = position.Get()

  function stop(name) {
    const handle = timers[name]
    if (handle == null) return
    timers[name] = null
    task.cancel(handle)
  }

  function after(name, seconds, run) {
    stop(name)
    const handle = task.delay(seconds, () => {
      if (timers[name] !== handle) return
      timers[name] = null
      run()
    })
    timers[name] = handle
  }

  function pet() {
    return PET_BY_ID[selectedPet.Get()] || PET_BY_ID[DEFAULT_PET]
  }

  function size() {
    const value = petSize.Get()
    return SIZES.includes(value) ? value : DEFAULT_SIZE
  }

  function motionAllowed() {
    return animated.Get() && !App.ReducedMotion()
  }

  function chime(gain) {
    if (!sound.Get() || !Audio) return
    try { Audio.PlayBytesAsync(CHIME_WAV, "audio/wav", { volume: Math.max(0, Math.min(1, gain)) }).then(() => {}, () => {}) } catch (error) {}
  }

  function say(line, seconds) {
    speech = line || ""
    stop("speech")
    if (speech) after("speech", seconds, () => { speech = ""; changed.Fire() })
  }

  function canSkit() {
    return enabled.Get() && skitsEnabled.Get() && motionAllowed() && phase === "idle" &&
      !forced && !typing && !hovered && !petting && !done && !drag
  }

  function armSkit() {
    stop("skit")
    if (!canSkit()) return
    after("skit", 15, () => {
      if (!canSkit()) return
      const scene = SKITS[nextSkit % SKITS.length]
      nextSkit += 1
      skit = scene.state
      changed.Fire()
      after("scene", scene.seconds, () => { skit = ""; armSkit(); changed.Fire() })
    })
  }

  function resetSkit() {
    stop("scene")
    skit = ""
    armSkit()
  }

  function clearTyping() {
    stop("typing")
    if (!typing) return
    typing = false
    armSkit()
    changed.Fire()
  }

  function choosePet(id, announce) {
    if (!PET_BY_ID[id]) return
    if (announce) manual.Set(true)
    selectedPet.Set(id)
    forced = ""
    petting = false
    stop("pet")
    nextQuote = 0
    nextSkit = 0
    say(announce ? pet().preview : "", 3.4)
    resetSkit()
    changed.Fire()
  }

  function followTheme() {
    manual.Set(false)
    const id = themePetId(Theme.Current())
    if (id && id !== pet().id) choosePet(id, false)
    changed.Fire()
  }

  function chooseState(state) {
    forced = forced === state ? "" : state
    say("", 0)
    resetSkit()
    changed.Fire()
  }

  function syncSession() {
    const session = Sessions.Routed()
    const key = sessionKey(session)
    const next = sessionPhase(session)
    if (key === route && next === phase) return
    const sameSession = key !== "" && key === route
    const wasWorking = phase === "thinking" || phase === "loading"
    route = key
    phase = next
    stop("done")
    stop("typing")
    stop("pet")
    typing = false
    petting = false
    forced = ""
    done = false
    say("", 0)
    if (!sameSession || !wasWorking) startedAt = next === "thinking" ? Date.now() : 0
    if (enabled.Get() && sameSession) {
      if (next === "thinking" && !wasWorking) say(pet().typingFx.think, 2.6)
      if (next === "error") say("Phi\u00ean g\u1eb7p l\u1ed7i. Th\u1eed l\u1ea1i nh\u00e9!", 3.2)
      if (next === "idle" && wasWorking) {
        done = true
        say("Xong r\u1ed3i! " + pet().sparkle, 2.8)
        if (startedAt && Date.now() - startedAt >= 2000) chime(0.18)
        after("done", 3, () => { done = false; armSkit(); changed.Fire() })
      }
    }
    resetSkit()
    changed.Fire()
  }

  function onTyping(text) {
    if (!enabled.Get() || phase !== "idle" || !Composer.Focused() || typeof text !== "string" || !text.trim()) {
      clearTyping()
      return
    }
    if (!typing) {
      typing = true
      resetSkit()
      changed.Fire()
    }
    after("typing", 1, clearTyping)
  }

  function touchPet() {
    if (Date.now() - lastDragAt < 260) return
    const mascot = pet()
    const quotes = mascot.quotes.length ? mascot.quotes : [mascot.preview]
    forced = ""
    petting = true
    say(quotes[nextQuote % quotes.length], 3)
    nextQuote += 1
    chime(0.22)
    after("pet", 2.8, () => { petting = false; armSkit(); changed.Fire() })
    resetSkit()
    changed.Fire()
  }

  function hoverPet(event) {
    const entered = event && event.entered === true
    if (entered === hovered) return
    hovered = entered
    if (entered && phase === "idle" && !typing && !forced && !petting && !done) {
      say(pet().motion, 2.6)
    }
    resetSkit()
    changed.Fire()
  }

  function boundedPosition(point) {
    const x = point && typeof point.x === "number" && isFinite(point.x) ? point.x : 0
    const y = point && typeof point.y === "number" && isFinite(point.y) ? point.y : 0
    const limitX = viewport && viewport.width > size() + 28 ? viewport.width - size() - 28 : 2400
    const limitY = viewport && viewport.height > size() + 18 ? viewport.height - size() - 18 : 1600
    return { x: Math.min(0, Math.max(-limitX, x)), y: Math.min(0, Math.max(-limitY, y)) }
  }

  function dragPet(event) {
    if (event.phase === "down") { drag = boundedPosition(pos); drag.moved = false; return }
    if (!drag) return
    if (event.phase === "move") {
      const dx = event.dx || 0
      const dy = event.dy || 0
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) <= 4) return
      drag.moved = true
      pos = boundedPosition({ x: drag.x + dx, y: drag.y + dy })
      changed.Fire()
    }
    if (event.phase === "up" || event.cancelled) {
      if (drag.moved) {
        lastDragAt = Date.now()
        if (event.cancelled) pos = position.Get()
        else position.Set(pos)
      }
      drag = null
      armSkit()
      changed.Fire()
    }
  }

  function resetPosition() {
    pos = { x: 0, y: 0 }
    position.Set(pos)
    changed.Fire()
  }

  function setEnabled() {
    enabled.Set(!enabled.Get())
    if (!enabled.Get()) {
      stop("pet")
      stop("typing")
      stop("done")
      hovered = false
      petting = false
      typing = false
      done = false
      drag = null
      forced = ""
      say("", 0)
    }
    resetSkit()
    changed.Fire()
  }

  function toggle(value) {
    value.Set(!value.Get())
    resetSkit()
    changed.Fire()
  }

  function activeState() {
    if (forced) return forced
    if (petting) return "pet"
    if (phase !== "idle") return phase
    if (done) return "done"
    if (typing) return "typing"
    if (hovered) return "action"
    return skit || "idle"
  }

  function artwork(id, state, width, height, play) {
    const stem = id + "/" + state
    const props = { w: width, h: height, fit: "contain", fadeIn: false }
    if (play) {
      const image = Images.Load("animations/" + stem + ".webp")
      if (Images.State(image).status === "loaded") return ui.image({ ...props, image })
    }
    return ui.image({ ...props, src: "pets/" + stem + ".svg" })
  }

  function openControls() {
    Popover.Close()
    Dialog.Open("controls")
  }

  function card(key, name, caption, id, state, active, run) {
    return ui.col({ key, w: 0, grow: 1, minW: 0, h: 95, gap: 2, align: "center", justify: "center",
      radius: 10, cursor: "pointer", role: "button", label: name, hover: "surface-hover",
      fill: active ? "surface-selected" : undefined, onPress: run }, [
      artwork(id, state, 58, 51, false),
      ui.text(name, { w: "full", textAlign: "center", size: 11, weight: active ? "semibold" : "regular", noWrap: true, truncate: true }),
      ui.text(caption, { w: "full", textAlign: "center", size: 10, color: "text-weak", noWrap: true, truncate: true }),
    ])
  }

  function gallery(view) {
    changed.Version()
    const mascot = pet()
    const state = activeState()
    const play = motionAllowed() && !view.reducedMotion
    const narrow = Layout.Narrow()
    let category = CATEGORIES[0]
    for (const item of CATEGORIES) if (item.id === tab) category = item
    const cards = category.states
      ? category.states.map((name) => card("state-" + name, STATE_LABELS[name], name, mascot.id, name, forced === name, () => chooseState(name)))
      : PETS.map((item) => card("pet-" + item.id, item.nameVi, item.name, item.id, "idle", item.id === mascot.id, () => choosePet(item.id, true)))
    const columns = narrow ? 2 : 4
    const rows = []
    for (let index = 0; index < cards.length; index += columns) {
      const row = cards.slice(index, index + columns)
      while (row.length < columns) row.push(ui.box({ grow: 1, w: 0 }))
      rows.push(ui.row({ key: tab + "-" + index, w: "full", gap: 6 }, row))
    }
    const portrait = artwork(mascot.id, state, state === "action" ? 168 : 90, 90, play)
    return ui.col({ w: "full", gap: 10, pad: 12 }, [
      ui.row({ w: "full", gap: 12, align: "center", pad: 8, radius: 12, fill: Theme.IsDark() ? mascot.bubbleBg : "#fff8eb" }, [
        portrait,
        ui.col({ grow: 1, minW: 0, gap: 3 }, [
          ui.text(mascot.nameVi, { size: 17, weight: "semibold", color: Theme.IsDark() ? mascot.bubbleText : "#211c18", noWrap: true, truncate: true }),
          ui.text(mascot.name + " \u00b7 " + STATE_LABELS[state], { size: 12, color: Theme.IsDark() ? mascot.bubbleText : "#4f433b", wrap: true }),
          ui.text(mascot.preview, { size: 11, color: Theme.IsDark() ? mascot.bubbleText : "#4f433b", wrap: true, maxLines: 2 }),
        ]),
        ui.button({ text: "T\u1ef1 \u0111\u1ed9ng", size: "small", variant: "outline", disabled: !forced, onPress: () => chooseState("") }),
      ]),
      ui.row({ w: "full", gap: 4, wrap: true }, CATEGORIES.map((item) => ui.button({
        key: "kuro-tab-" + item.id, text: item.label + " " + (item.states ? item.states.length : item.count), size: "small",
        variant: tab === item.id ? "primary" : "ghost", onPress: () => { tab = item.id; changed.Fire() },
      }))),
      ui.col({ key: "kuro-grid-" + tab, w: "full", gap: 6, maxH: 305, scrollY: true }, rows),
      ui.divider(),
      ui.row({ w: "full", gap: 5, wrap: true }, [
        ui.button({ text: enabled.Get() ? "\u1ea8n pet" : "Hi\u1ec7n pet", size: "small", variant: "outline", onPress: setEnabled }),
        ui.button({ text: "Chuy\u1ec3n \u0111\u1ed9ng: " + (animated.Get() ? "b\u1eadt" : "t\u1eaft"), size: "small", variant: "ghost", onPress: () => toggle(animated) }),
        ui.button({ text: "T\u1ef1 di\u1ec5n: " + (skitsEnabled.Get() ? "b\u1eadt" : "t\u1eaft"), size: "small", variant: "ghost", onPress: () => toggle(skitsEnabled) }),
        ui.button({ text: "\u00c2m b\u00e1o: " + (sound.Get() ? "b\u1eadt" : "t\u1eaft"), size: "small", variant: "ghost", onPress: () => toggle(sound) }),
        ui.button({ text: "Theo theme", size: "small", variant: "ghost", disabled: !manual.Get(), onPress: followTheme }),
        ui.button({ text: "V\u1ec1 g\u00f3c", size: "small", variant: "ghost", onPress: resetPosition }),
        ui.select({ w: 113, label: "C\u1ee1 linh v\u1eadt", value: String(size()), options: SIZES.map((value) => ({ value: String(value), label: value + " px" })), onChange: (event) => {
          const value = Number(event.value)
          if (!SIZES.includes(value)) return
          petSize.Set(value)
          changed.Fire()
        } }),
      ]),
    ])
  }

  for (const mascot of PETS) {
    ctx.AddTheme({
      id: mascot.id, name: "KuroLab " + mascot.name,
      dark: { palette: { neutral: mascot.neutral, ink: mascot.bubbleText, primary: mascot.accent, interactive: mascot.accent, success: "#34d399", warning: "#fbbf24", error: "#f87171", info: mascot.accent } },
      light: { palette: { neutral: "#faf9f6", ink: "#1c1917", primary: mascot.accent, interactive: mascot.accent, success: "#059669", warning: "#d97706", error: "#dc2626", info: mascot.accent } },
    })
  }
  ctx.AddDialog({ id: "controls", title: "KuroLab", size: "large", render: gallery })
  ctx.AddSettingsPage({ id: "settings", title: "KuroLab", description: "Chibi coding companions", render: gallery })
  ctx.AddCommand({ id: "open", title: "KuroLab: Linh v\u1eadt & hi\u1ec7u \u1ee9ng", slash: { name: "kurolab" }, run: openControls })
  ctx.AddComposerPill({ id: "kurolab-pets", order: 60, show: () => ({ label: "KuroLab", title: "KuroLab: 24 linh v\u1eadt" }), run: openControls })

  ctx.AddSlot({
    id: "pet", at: "window.overlay", order: 40,
    render: (view, props) => {
      changed.Version()
      if (!enabled.Get()) return null
      viewport = props
      const mascot = pet()
      const state = activeState()
      const width = size()
      const imageWidth = state === "action" ? Math.round(width * 1.95) : width
      const imageHeight = state === "action" ? Math.round(width * 0.8) : width
      const dark = Theme.IsDark()
      const play = motionAllowed() && !view.reducedMotion
      const currentPos = boundedPosition(pos)
      const children = []
      if (speech) {
        children.push(ui.box({ key: "kuro-speech", pin: { right: 4, bottom: width + 4 }, w: 228,
          px: 11, py: 8, radius: 14, fill: dark ? mascot.bubbleBg : "#fffaf2",
          border: dark ? mascot.bubbleBorder : mascot.accent, borderWidth: 1, shadow: "floating" }, [
          ui.text(speech, { size: 12, lineHeight: 17, color: dark ? mascot.bubbleText : "#1c1917", wrap: true }),
        ]))
      }
      if (!speech && (state === "action" || state === "typing" || state === "thinking")) {
        const particles = state === "action" ? mascot.hoverBursts : mascot.typingFx.particles
        const sparkles = []
        for (let index = 0; index < Math.min(particles.length, 3); index += 1) {
          sparkles.push(ui.box({ key: "particle-" + index + "-" + state, w: 20, h: 22,
            loop: play ? "slide:" + (1.15 + index * 0.25) + ":0:-0.30" : undefined }, [
            ui.text(particles[index], { size: 15, lineHeight: 21 }),
          ]))
        }
        children.push(ui.row({ key: "kuro-burst", pin: { right: width - 14, bottom: width - 2 }, gap: 2 }, sparkles))
      }
      children.push(ui.box({ key: "kuro-art-" + mascot.id + "-" + state, pin: { right: 0, bottom: 0 }, w: imageWidth, h: imageHeight }, [
        artwork(mascot.id, state, imageWidth, imageHeight, play),
      ]))
      children.push(ui.box({ key: "kuro-pet-hit", pin: { right: 0, bottom: 0 }, w: width, h: width,
        cursor: drag && drag.moved ? "grabbing" : "grab", role: "button", label: "KuroLab " + mascot.nameVi,
        help: "Vu\u1ed1t ve: b\u1ea5m \u00b7 Di chuy\u1ec3n: k\u00e9o \u00b7 Tu\u1ef3 ch\u1ec9nh: /kurolab", helpSide: "left",
        onPress: touchPet, onDrag: dragPet, onHover: hoverPet,
      }))
      return ui.box({ key: "kuro-pet-root", pin: { right: 14 - currentPos.x, bottom: 8 - currentPos.y }, w: Math.max(240, imageWidth), h: width + 104 }, children)
    },
  })

  Theme.Changed.Connect(() => { if (!manual.Get()) followTheme(); else changed.Fire() })
  Sessions.RoutedChanged.Connect(syncSession)
  Sessions.Changed.Connect(syncSession)
  Composer.TextChanged.Connect(onTyping)
  Composer.FocusChanged.Connect((focused) => { if (!focused) clearTyping() })
  App.ReducedMotionChanged.Connect(() => { resetSkit(); changed.Fire() })
  ctx.Disposing.Connect(() => { for (const name of Object.keys(timers)) stop(name) })
  if (!manual.Get()) followTheme()
  armSkit()
})

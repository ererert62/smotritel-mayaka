// Конструктор уровней «Смотритель Маяка»
window.GAME_DATA = {
  "storyNotes": {
    "atticIntro": {
      "title": "📜 Чердак маяка — Найденная записка",
      "text": "«На чердаке дедушкиного маяка ты обнаружила старый сундук, а внутри — отдельные части гобеленов...»\n«Но почему они разорваны? Может, сложив и сшив их, я смогу узнать их историю?»"
    },
    "atticEnding": {
      "title": "📜 Чердак маяка — После гобеленов",
      "text": "«Жаль, но история на гобеленах не дала нам ответов на всё, что произошло здесь...»\n«Надо посмотреть — может, что-то найдётся на чердаке ещё?»"
    }
  },
  "chapters": [
    {
      "id": 0,
      "title": "Глава I",
      "albumTitle": "«Старый Маяк»",
      "introQuote": "«История смотрителя...»",
      "epilogue": "Это была история о смотрителе маяка, который уже десять лет каждую ночь зажигал свет на берегу, где он, казалось, давно уже никому не был нужен...",
      "secretText": "✦ Все 7 бусин на месте: в тумане открылась изнанка полотна — «Ночь расставания»!",
      "beadsTotal": 7,
      "beadSpots": [
        {
          "x": 97,
          "y": 59,
          "kind": "star",
          "color": "#ffe875",
          "scale": 0.6
        },
        {
          "x": 153,
          "y": 61,
          "kind": "star",
          "color": "#f2c831",
          "scale": 1.05
        },
        {
          "x": 261,
          "y": 92,
          "kind": "lens",
          "color": "#ff9436",
          "angle": -180,
          "scale": 1.25
        },
        {
          "x": 318,
          "y": 80,
          "kind": "moon",
          "scale": 2.2
        },
        {
          "x": 215,
          "y": 161,
          "kind": "waves"
        },
        {
          "x": 244,
          "y": 208,
          "kind": "waves",
          "scale": 0.65
        },
        {
          "x": 285,
          "y": 194,
          "kind": "hearth",
          "scale": 0.65
        }
      ],
      "imgFile": "gobelen1.jpg"
    },
    {
      "id": 1,
      "title": "Тайная I",
      "albumTitle": "«Ночь расставания»",
      "secret": true,
      "parentChapter": 0,
      "specialColor": "green",
      "introQuote": "«Под подкладкой старого сундука скрывалась ещё одна история — ночь, о которой смотритель вспоминал чаще всего...»",
      "epilogue": "После той ночи корабль не вернулся. Но каждую ночь на вершине маяка продолжал гореть обещанный огонь.",
      "secretText": "✦ Огонёк вспыхнул на вершине маяка — свет обещания не гас ни на одну ночь.",
      "beadsTotal": 5,
      "beadSpots": [
        {
          "x": 87,
          "y": 55,
          "kind": "secretYellow",
          "label": "Огонь маяка",
          "color": "#ff9436"
        },
        {
          "x": 342,
          "y": 218,
          "kind": "waves",
          "color": "#70d6ff",
          "scale": 1.6
        },
        {
          "x": 309,
          "y": 156,
          "kind": "secretGreen",
          "color": "#5ef5a8",
          "label": "Огонёк на горизонте",
          "scale": 0.4
        },
        {
          "x": 353,
          "y": 112,
          "kind": "dust",
          "color": "#ffffff"
        },
        {
          "x": 177,
          "y": 202,
          "kind": "hearth",
          "color": "#ff9436",
          "scale": 0.65
        }
      ],
      "imgFile": "secret_gobelen1.jpg"
    },
    {
      "id": 2,
      "title": "Глава II",
      "albumTitle": "«Бортовой журнал»",
      "introQuote": "«Многие удивлялись, почему он до сих пор живёт здесь один. Но каждую ночь смотритель открывал старый журнал и вновь перечитывал одну и ту же запись...»",
      "epilogue": "Среди всех записей была одна страница, которую он перечитывал чаще остальных.",
      "secretText": "✦ Все 7 бусин на месте: между переплётом и тканью проступила - «Вырванные страницы»!",
      "beadsTotal": 7,
      "beadSpots": [
        {
          "x": 65,
          "y": 79,
          "kind": "dust",
          "color": "#d28eff",
          "scale": 1.3
        },
        {
          "x": 105,
          "y": 92,
          "kind": "secretOrange",
          "label": "Пламя свечи",
          "scale": 0.7
        },
        {
          "x": 48,
          "y": 156,
          "kind": "hearth",
          "color": "#d9a44a",
          "scale": 0.7
        },
        {
          "x": 207,
          "y": 97,
          "kind": "lens",
          "color": "#ff9436",
          "angle": 4,
          "scale": 2.1
        },
        {
          "x": 320,
          "y": 51,
          "kind": "star",
          "scale": 0.45
        },
        {
          "x": 392,
          "y": 84,
          "kind": "star",
          "color": "#f09347",
          "scale": 0.85
        },
        {
          "x": 344,
          "y": 222,
          "kind": "dust",
          "color": "#d28eff",
          "scale": 1.4
        }
      ],
      "imgFile": "gobelen2.jpg",
      "specialColor": "orange"
    },
    {
      "id": 3,
      "title": "Тайная II",
      "albumTitle": "«Вырванные страницы»",
      "secret": true,
      "parentChapter": 2,
      "introQuote": "«Несколько страниц в конце журнала были аккуратно вырезаны и спрятаны на изнанке гобелена...»",
      "epilogue": "Теперь становилось понятно, почему маяк продолжал гореть спустя столько лет. Он не ждал корабли. Он хранил обещание.",
      "secretText": "✦ Особый огонёк разгорелся в пламени свечи — слова «Не гаси свет. Я найду дорогу домой» ожили.",
      "beadsTotal": 2,
      "beadSpots": [
        {
          "x": 277,
          "y": 140,
          "kind": "hearth",
          "label": "Пламя свечи",
          "scale": 0.65
        },
        {
          "x": 66,
          "y": 103,
          "kind": "hearth",
          "color": "#f57a0f",
          "scale": 0.85
        }
      ],
      "imgFile": "secret_gobelen2.jpg"
    },
    {
      "id": 4,
      "title": "Глава III",
      "albumTitle": "«Взгляд в ночь»",
      "introQuote": "«Каждый вечер после заката он поднимался к одному и тому же окну и подолгу смотрел в темноту моря...»",
      "epilogue": "Сколько бы лет ни прошло, он всё ещё оставлял для неё свет.",
      "secretText": "✦ Все 7 бусин на месте.",
      "beadsTotal": 7,
      "beadSpots": [
        {
          "x": 82,
          "y": 49,
          "kind": "star",
          "scale": 1.25
        },
        {
          "x": 321,
          "y": 108,
          "kind": "star",
          "color": "#f5c38a",
          "scale": 0.45
        },
        {
          "x": 72,
          "y": 72,
          "kind": "star",
          "color": "#effbd5",
          "scale": 1.4
        },
        {
          "x": 234,
          "y": 74,
          "kind": "secretGreen",
          "label": "Огонёк на горизонте",
          "color": "#ff4d6d",
          "scale": 1.7
        },
        {
          "x": 390,
          "y": 56,
          "kind": "star",
          "color": "#eea96d",
          "scale": 1.75
        },
        {
          "x": 404,
          "y": 95,
          "kind": "star",
          "scale": 0.5
        },
        {
          "x": 144,
          "y": 151,
          "kind": "hearth",
          "color": "#ff9436",
          "scale": 0.7
        }
      ],
      "imgFile": "gobelen3.jpg",
      "isEnding": false,
      "anchorSpot": {
        "x": 225,
        "y": 78
      },
      "specialColor": "green"
    },
    {
      "id": 5,
      "title": "Тайная III",
      "albumTitle": "«Ответный огонёк»",
      "secret": true,
      "parentChapter": 4,
      "specialColor": "green",
      "introQuote": "«На самом дне сундука лежал небольшой лоскут, расшитый золотой нитью...»",
      "epilogue": "И тогда смотритель понял: сколько бы времени ни прошло, надежда не была напрасной. Далеко на горизонте кто-то плыл на свет его маяка.",
      "secretText": "✦ Особый зелёный огонёк вспыхнул на горизонте — тот самый огонёк фонаря из ночи расставания! ",
      "beadsTotal": 1,
      "beadSpots": [
        {
          "x": 205,
          "y": 101,
          "kind": "secretGreen",
          "label": "Огонёк на горизонте",
          "scale": 0.4
        }
      ],
      "imgFile": "secret_gobelen3.jpg",
      "isEnding": false,
      "anchorSpot": {
        "x": 225,
        "y": 78
      }
    },
    {
      "id": 6,
      "title": "Глава IV",
      "albumTitle": "«Особый вечер»",
      "imgFile": "gobelen4a.jpg",
      "secret": false,
      "introQuote": "«Какой-то кораблик маячил на горизонте...»",
      "epilogue": "Так завершилась эта часть воспоминаний.",
      "secretText": "✦ Полотно  собрано.",
      "beadsTotal": 3,
      "beadSpots": [
        {
          "x": 331,
          "y": 240,
          "kind": "waves",
          "color": "#66b5ff",
          "scale": 1.5
        },
        {
          "x": 200,
          "y": 222,
          "kind": "secretOrange",
          "label": "Пламя свечи",
          "color": "#ff9436",
          "scale": 0.65
        },
        {
          "x": 295,
          "y": 79,
          "kind": "beacon",
          "color": "#ff9436",
          "angle": 12,
          "scale": 1.2
        }
      ],
      "specialColor": "orange"
    },
    {
      "id": 7,
      "title": "Финал",
      "albumTitle": "«Финал»",
      "imgFile": "gobelen4.jpg",
      "secret": true,
      "parentChapter": 6,
      "specialColor": "red",
      "introQuote": "«История встречи...»",
      "epilogue": "Так завершилась эта часть воспоминаний.",
      "secretText": "✦ Полотно «Финал» собрано.",
      "beadsTotal": 1,
      "beadSpots": [
        {
          "x": 207,
          "y": 199,
          "kind": "secretRed",
          "label": "Бьющееся сердце",
          "scale": 1.9
        }
      ]
    },
    {
      "id": 8,
      "title": "Конец истории",
      "albumTitle": "«Надежда и верность»",
      "imgFile": "end.jpg",
      "secret": false,
      "isEnding": true,
      "anchorSpot": {
        "x": 224,
        "y": 69
      },
      "introQuote": "«Годы ожидания не помешали Диму  сохранить огонёк любви в своём сердце ...»",
      "epilogue": "Так завершилась эта часть воспоминаний.",
      "secretText": "✦ Полотно «Конец истории» собрано.",
      "beadsTotal": 14,
      "beadSpots": [
        {
          "x": 72,
          "y": 47,
          "kind": "beacon",
          "color": "#ffe875",
          "angle": 11,
          "scale": 1.15
        },
        {
          "x": 308,
          "y": 50,
          "kind": "moon",
          "color": "#fff2b2",
          "scale": 1.25
        },
        {
          "x": 405,
          "y": 61,
          "kind": "star",
          "color": "#f1ffa8",
          "scale": 0.75
        },
        {
          "x": 402,
          "y": 244,
          "kind": "hearth",
          "color": "#ff9436",
          "scale": 1.15
        },
        {
          "x": 216,
          "y": 247,
          "kind": "secretRed",
          "color": "#ff4d6d",
          "scale": 1.45
        },
        {
          "x": 129,
          "y": 209,
          "kind": "waves",
          "color": "#70d6ff",
          "scale": 1.3
        },
        {
          "x": 387,
          "y": 134,
          "kind": "secretGreen",
          "color": "#58ff4d",
          "label": "Огонёк на горизонте",
          "scale": 0.65
        },
        {
          "x": 46,
          "y": 129,
          "kind": "hearth",
          "color": "#ff9436",
          "scale": 0.5
        },
        {
          "x": 59,
          "y": 247,
          "kind": "dust",
          "color": "#d28eff",
          "scale": 1.35
        },
        {
          "x": 317,
          "y": 202,
          "kind": "waves",
          "color": "#7094ff",
          "scale": 1.1
        },
        {
          "x": 150,
          "y": 33,
          "kind": "star",
          "color": "#ffe875",
          "scale": 0.4
        },
        {
          "x": 265,
          "y": 35,
          "kind": "star",
          "color": "#fbf1c1"
        },
        {
          "x": 110,
          "y": 142,
          "kind": "arch",
          "color": "#9f75ff",
          "scale": 1.35
        },
        {
          "x": 343,
          "y": 142,
          "kind": "star",
          "color": "#8575ff",
          "scale": 1.25
        }
      ],
      "specialColor": "green"
    }
  ],
  "levels": [
    {
      "chapter": 0,
      "name": "1. Тропа на холм",
      "albumLine": "Бывают грустные истории, которые по-настоящему сможет понять лишь тот, кто сам однажды кого-то очень долго ждал... Тропа вилась через тихий зелёный холм к самому краю тёмного моря.",
      "winMessage": "Первый лоскут вшит!",
      "width": 11,
      "height": 5,
      "spoolMax": 6,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 7,
        "y2": 3
      },
      "crop": {
        "rx": 0.0191,
        "ry": 0.6379,
        "rw": 0.4969,
        "rh": 0.3194
      },
      "start": {
        "x": 1,
        "y": 3
      },
      "fixed": [
        "           ",
        " ....      ",
        " ...B      ",
        " .*..      ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#b7d7f0",
          "x": 7,
          "y": 1,
          "solvedX": 5,
          "solvedY": 1,
          "cells": [
            "...",
            "B.E",
            "..."
          ]
        }
      ]
    },
    {
      "chapter": 6,
      "name": "16. Он выбежал навтречу кораблю.",
      "albumLine": "Огонёк приближался ! Как когда-то в молодости ноги  Дима несли его по этому берегу словно и не было этих десяти лет.",
      "winMessage": "Фрагмент сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.0131,
        "ry": 0.3485,
        "rw": 0.6667,
        "rh": 0.5
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..   B#..* ",
        " .#     R#. ",
        " .B       B ",
        " ..      .. ",
        " E.B   .B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p_3260",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B "
          ]
        },
        {
          "id": "p_2_889",
          "stroke": "#ffd166",
          "x": 7,
          "y": 3,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B#B"
          ]
        }
      ]
    },
    {
      "chapter": 6,
      "name": "17. Мысли окутали его разум...",
      "albumLine": "А что если это просто чей-то заблудившийся корабль ? Что если он просто уже сошел с ума от одиночества ?",
      "winMessage": "Фрагмент сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.5551,
        "ry": 0.0469,
        "rw": 0.4336,
        "rh": 0.3252
      },
      "start": {
        "x": 10,
        "y": 1
      },
      "fixed": [
        "            ",
        " .B     B.. ",
        " .#      #. ",
        " .*       . ",
        " .       .. ",
        " E B B  B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p_7736",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 1,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".#",
            "B "
          ]
        },
        {
          "id": "p_2_041",
          "stroke": "#ffd166",
          "x": 3,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 6,
      "name": "18.  Это был решающий момент.",
      "albumLine": "Корабль в темноте подплыл к пирсу. Он боялся оторвать глаза от волн накатывающих на каменистый берег ... Боялся, что увидит обычных моряков...",
      "winMessage": "Фрагмент сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.4972,
        "ry": 0.5942,
        "rw": 0.424,
        "rh": 0.318
      },
      "start": {
        "x": 1,
        "y": 5
      },
      "fixed": [
        "            ",
        " .B      .* ",
        " .#       . ",
        " .B       B ",
        " ..      .B ",
        " .B    B..E ",
        "            "
      ],
      "patches": [
        {
          "id": "p_5348",
          "stroke": "#e06c9f",
          "x": 8,
          "y": 1,
          "solvedX": 5,
          "solvedY": 1,
          "cells": [
            "B ",
            "R.",
            " B"
          ]
        },
        {
          "id": "p_2_884",
          "stroke": "#ffd166",
          "x": 5,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "BL",
            ".B"
          ]
        }
      ]
    },
    {
      "chapter": 7,
      "name": "Т4.1 Маяк светил не зря. ",
      "albumLine": "Маяк светил не зря. Все эти годы маяк не зря посылал свои лучи в тёмную морскую даль... Он дождался...",
      "winMessage": "Фрагмент сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.6163,
        "ry": 0.3531,
        "rw": 0.3837,
        "rh": 0.2878
      },
      "start": {
        "x": 1,
        "y": 4
      },
      "fixed": [
        "            ",
        " ..B    B.* ",
        " .#      #. ",
        " .B       B ",
        " .L       B ",
        " EB       . ",
        "            "
      ],
      "patches": [
        {
          "id": "p_1_745",
          "stroke": "#b7d7f0",
          "x": 5,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B ",
            "R#"
          ]
        },
        {
          "id": "p_2_599",
          "stroke": "#ffd166",
          "x": 4,
          "y": 4,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "  B",
            "B.."
          ]
        },
        {
          "id": "p_3_508",
          "stroke": "#e06c9f",
          "x": 8,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 7,
      "name": "Т4.2 ",
      "albumLine": "Сердце трепетало в груди Дима. Это был тот самый корабль... Ксюня всё таки вернулась!",
      "winMessage": "Фрагмент сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.0147,
        "ry": 0.02,
        "rw": 0.3312,
        "rh": 0.2484
      },
      "start": {
        "x": 10,
        "y": 1
      },
      "fixed": [
        "            ",
        " EB#B    B. ",
        " .B      #. ",
        "          B ",
        "         #B ",
        "       .B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p_1_524",
          "stroke": "#b7d7f0",
          "x": 3,
          "y": 4,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "..",
            ".B"
          ]
        },
        {
          "id": "p_2_327",
          "stroke": "#ffd166",
          "x": 5,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "*#",
            ".B"
          ]
        },
        {
          "id": "p_3_480",
          "stroke": "#e06c9f",
          "x": 4,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#B."
          ]
        },
        {
          "id": "p_4_619",
          "stroke": "#b5ede7",
          "x": 1,
          "y": 5,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 7,
      "name": "Т4.3 Встреча.",
      "albumLine": "Словно и не было разлуки ... Уже ничто не имело значения, ни причина долгого расставания, ни тяготы и скорби прошлых лет. Ведь она была вновь рядом. Она рядом и ему больше ничего не нужно было в этой жизни...  Любовь никогда не перестает.",
      "winMessage": "Финал сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.1981,
        "ry": 0.2073,
        "rw": 0.5652,
        "rh": 0.4239
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B B  B.. ",
        " .#       . ",
        " ..      B. ",
        " .        . ",
        " .    RB BE ",
        "            "
      ],
      "patches": [
        {
          "id": "p_1_325",
          "stroke": "#b7d7f0",
          "x": 2,
          "y": 5,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "BL"
          ]
        },
        {
          "id": "p_2_444",
          "stroke": "#ffd166",
          "x": 5,
          "y": 4,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B",
            "#"
          ]
        },
        {
          "id": "p_3_686",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#B"
          ]
        },
        {
          "id": "p_4_181",
          "stroke": "#b5ede7",
          "x": 3,
          "y": 4,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B#",
            " #"
          ]
        },
        {
          "id": "p_5_636",
          "stroke": "#d9e8b8",
          "x": 3,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#B"
          ]
        }
      ]
    },
    {
      "chapter": 0,
      "name": "2. Море и парусник",
      "albumLine": "Лишь редкие рыбацкие лодки появлялись вдали, нарушая бесконечную тишину залива.",
      "winMessage": "Лодка встала на место!",
      "width": 10,
      "height": 6,
      "spoolMax": 13,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 8,
        "y2": 4
      },
      "crop": {
        "rx": 0.2101,
        "ry": 0.4095,
        "rw": 0.3696,
        "rh": 0.2772
      },
      "start": {
        "x": 1,
        "y": 4
      },
      "fixed": [
        "          ",
        " .*.B  B. ",
        " B      R ",
        " .      B ",
        " .      E ",
        "          "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#d9e8b8",
          "x": 2,
          "y": 3,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            "BL",
            " B"
          ]
        },
        {
          "id": "p_2_725",
          "stroke": "#ffd166",
          "x": 5,
          "y": 3,
          "solvedX": 3,
          "solvedY": 3,
          "cells": [
            "B.B"
          ]
        }
      ]
    },
    {
      "chapter": 0,
      "name": "3. Башня маяка",
      "albumLine": "Старый маяк давно считался заброшенным, но каждый вечер в его окне всё равно загорался огонь.",
      "winMessage": "Башня сшита!",
      "width": 10,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 8,
        "y2": 5
      },
      "crop": {
        "rx": 0.3713,
        "ry": 0.1815,
        "rw": 0.5083,
        "rh": 0.4765
      },
      "start": {
        "x": 1,
        "y": 2
      },
      "fixed": [
        "          ",
        " ..B      ",
        " ...      ",
        " ..       ",
        " ..L    # ",
        " ...  BE. ",
        "          "
      ],
      "patches": [
        {
          "id": "terra",
          "stroke": "#f5c2b8",
          "x": 6,
          "y": 1,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B*.",
            "...",
            "R#B"
          ]
        }
      ]
    },
    {
      "chapter": 0,
      "name": "4. Луч над горами",
      "albumLine": "Золотой луч медленно скользил над морем хотя корабли не ходили тут уже много лет...",
      "winMessage": "Почему?",
      "width": 11,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.011,
        "ry": 0.04,
        "rw": 0.6125,
        "rh": 0.5104
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "           ",
        " ..B   B.* ",
        " .#.     . ",
        " .*.    RB ",
        " ...     . ",
        "       BE  ",
        "           "
      ],
      "patches": [
        {
          "id": "p_4_984",
          "stroke": "#b5ede7",
          "x": 5,
          "y": 2,
          "solvedX": 5,
          "solvedY": 3,
          "cells": [
            ".L",
            ".B"
          ]
        }
      ]
    },
    {
      "chapter": 0,
      "name": "5. Дом и луна",
      "albumLine": "Несмотря на это смотритель Дим продолжал подниматься по лестнице к фонарю снова и снова зажигая его каждый день...",
      "winMessage": "Глава I собрана!",
      "width": 10,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 8,
        "y2": 5
      },
      "crop": {
        "rx": 0.5666,
        "ry": 0.3938,
        "rw": 0.4045,
        "rh": 0.3792
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "          ",
        " ..B   B. ",
        " .#.    . ",
        " .*.      ",
        " ...      ",
        "     BE   ",
        "          "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#b5ede7",
          "x": 5,
          "y": 3,
          "solvedX": 6,
          "solvedY": 4,
          "cells": [
            "B."
          ]
        },
        {
          "id": "p_2_824",
          "stroke": "#ffd166",
          "x": 7,
          "y": 4,
          "solvedX": 5,
          "solvedY": 3,
          "cells": [
            "B*",
            ". "
          ]
        }
      ]
    },
    {
      "chapter": 1,
      "name": "Т1.1 Шторм над морем",
      "albumLine": "Много лет назад над заливом поднялась буря, каких не помнили даже старые рыбаки.",
      "winMessage": "Первый лоскут сшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.1389,
        "ry": 0.3959,
        "rw": 0.5241,
        "rh": 0.3931
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B   B... ",
        " .#.   *..B ",
        " ..B    R   ",
        " ...      B ",
        " *.E    B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 3,
          "cells": [
            ".L",
            "#B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#b7d7f0",
          "x": 6,
          "y": 2,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 1,
      "name": "Т1.2 Уходящий корабль",
      "albumLine": "Небольшое судно исчезало среди волн, на корме горел тёплый фонарь, унося прочь его любимую. Ксюня для Дима  - самое дорогое на этом свете....",
      "winMessage": "Лоскут бури вшит!",
      "width": 12,
      "height": 7,
      "spoolMax": 7,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.576,
        "ry": 0.4361,
        "rw": 0.3181,
        "rh": 0.2386
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B    B.* ",
        " .#     R#. ",
        " EB      .B ",
        " .B       . ",
        " *.    B  B ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 2,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            "#L",
            ".B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#ffd166",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 4,
          "cells": [
            "B.",
            ".B"
          ]
        },
        {
          "id": "p_3_622",
          "stroke": "#e06c9f",
          "x": 7,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B",
            "."
          ]
        }
      ]
    },
    {
      "chapter": 1,
      "name": "Т1.3 Последний огонь",
      "albumLine": "Она не могла объяснить почему уезжает и надолго ли ... Перед самым отплытием Ксюня сказала: «Я обязательно вернусь. Жди меня и просто зажигай для меня огонь маяка».",
      "winMessage": "Тайная I собрана!",
      "width": 12,
      "height": 7,
      "spoolMax": 7,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.4838,
        "ry": 0.2947,
        "rw": 0.4924,
        "rh": 0.3693
      },
      "start": {
        "x": 1,
        "y": 5
      },
      "fixed": [
        "            ",
        " ..B    B.. ",
        " .##    R*B ",
        " E..    B#  ",
        " ...      B ",
        " ..B    B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 6,
          "y": 1,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            "#L",
            ".B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#b5ede7",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 4,
          "cells": [
            "B.",
            ".B"
          ]
        },
        {
          "id": "p_3_297",
          "stroke": "#e06c9f",
          "x": 4,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#B"
          ]
        }
      ]
    },
    {
      "chapter": 2,
      "name": "6. Полки с книгами",
      "albumLine": "Прошло долгих десять лет. Дим жил совсем один среди старых книг, карт и морских историй.",
      "winMessage": "Совсем один...",
      "width": 11,
      "height": 7,
      "spoolMax": 9,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 8,
        "y2": 5
      },
      "crop": {
        "rx": 0.02,
        "ry": 0.05,
        "rw": 0.23,
        "rh": 0.34
      },
      "start": {
        "x": 2,
        "y": 5
      },
      "fixed": [
        "           ",
        " EB     B  ",
        "        B  ",
        "           ",
        "           ",
        "  .B..B    ",
        "           "
      ],
      "patches": [
        {
          "id": "p3",
          "stroke": "#b7d7f0",
          "x": 5,
          "y": 1,
          "solvedX": 3,
          "solvedY": 1,
          "cells": [
            "B."
          ]
        },
        {
          "id": "p2",
          "stroke": "#c4a476",
          "x": 8,
          "y": 4,
          "solvedX": 7,
          "solvedY": 3,
          "cells": [
            "*B",
            "B."
          ]
        },
        {
          "id": "p_3_081",
          "stroke": "#e06c9f",
          "x": 1,
          "y": 1,
          "solvedX": 2,
          "solvedY": 2,
          "cells": [
            "  #",
            "B.B"
          ]
        },
        {
          "id": "p_4_645",
          "stroke": "#b5ede7",
          "x": 4,
          "y": 1,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 2,
      "name": "7. Линза маяка",
      "albumLine": "Каждый вечер он тщательно очищал линзу фонаря, словно готовясь к важной встрече.",
      "winMessage": "Грустная история...",
      "width": 11,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.36,
        "ry": 0.06,
        "rw": 0.3,
        "rh": 0.42
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "           ",
        " ...B  B.. ",
        " .#.     . ",
        " ...    RB ",
        " ..B     . ",
        " ...  EB.. ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#ffd166",
          "x": 5,
          "y": 2,
          "solvedX": 6,
          "solvedY": 3,
          "cells": [
            "*L",
            "#B"
          ]
        },
        {
          "id": "p_2_083",
          "stroke": "#ffd166",
          "x": 6,
          "y": 4,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        },
        {
          "id": "p_3_100",
          "stroke": "#e06c9f",
          "x": 4,
          "y": 4,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            ".",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 2,
      "name": "8. Окно и луч",
      "albumLine": "Сквозь окно золотой луч ложился на воду и тянулся далеко за горизонт.",
      "winMessage": "Отлично!",
      "width": 12,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.62,
        "ry": 0.06,
        "rw": 0.34,
        "rh": 0.46
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B   BB.. ",
        " .#.      B ",
        " .          ",
        " .        B ",
        " .B   B E   ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e27e5b",
          "x": 3,
          "y": 4,
          "solvedX": 8,
          "solvedY": 4,
          "cells": [
            "*B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#b7d7f0",
          "x": 8,
          "y": 3,
          "solvedX": 8,
          "solvedY": 2,
          "cells": [
            "B",
            "."
          ]
        },
        {
          "id": "p_3_426",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 1,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B#",
            " B"
          ]
        }
      ]
    },
    {
      "chapter": 2,
      "name": "9. Стол и журнал",
      "albumLine": "Перед сном он открывал потрёпанный журнал и долго всматривался в выцветшие строки.",
      "winMessage": "Сшито!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.0339,
        "ry": 0.2917,
        "rw": 0.5445,
        "rh": 0.4084
      },
      "start": {
        "x": 1,
        "y": 5
      },
      "fixed": [
        "            ",
        " E.B    B.. ",
        " ###    R . ",
        "          B ",
        " .*.      B ",
        " ..B      B ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#f2e4ce",
          "x": 5,
          "y": 4,
          "solvedX": 8,
          "solvedY": 4,
          "cells": [
            "..",
            "BB"
          ]
        },
        {
          "id": "p2",
          "stroke": "#ffd166",
          "x": 5,
          "y": 2,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            "*L",
            "#B"
          ]
        },
        {
          "id": "p_5_548",
          "stroke": "#d9e8b8",
          "x": 4,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 2,
      "name": "10. Кресло у люка",
      "albumLine": "Это было не просто кресло и не просто корабельный журнал и не просто отчёты смотрителя. Это была память о ней ... ",
      "winMessage": "Глава II собрана!",
      "width": 12,
      "height": 7,
      "spoolMax": 11,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.55,
        "ry": 0.45,
        "rw": 0.39,
        "rh": 0.45
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B  B.... ",
        " .#.    ..B ",
        " .*     R   ",
        " ..       B ",
        " ...   .E   ",
        "            "
      ],
      "patches": [
        {
          "id": "p_2_862",
          "stroke": "#ffd166",
          "x": 4,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "*.",
            ".B"
          ]
        },
        {
          "id": "p_2_583",
          "stroke": "#ffd166",
          "x": 6,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "  ",
            "B#"
          ]
        }
      ]
    },
    {
      "chapter": 3,
      "name": "Т2.1 Вырванная запись",
      "albumLine": "Чернила давно выцвели, но слова на открытой странице всё ещё можно было разобрать.",
      "winMessage": "Запись вшита!",
      "width": 11,
      "height": 7,
      "spoolMax": 6,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.05,
        "ry": 0.05,
        "rw": 0.49,
        "rh": 0.57
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "           ",
        " ..B  B... ",
        " ..#    R. ",
        " ..B    #B ",
        " ..#    #. ",
        " E.#   .B. ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 4,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B "
          ]
        },
        {
          "id": "p2",
          "stroke": "#b7d7f0",
          "x": 6,
          "y": 2,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 3,
      "name": "Т2.2 Старое обещание",
      "albumLine": "Дим записал в журнале её обещание :«Если дела задержит меня дольше, чем я думаю, не гаси маяк я обязательно вернусь ! ».",
      "winMessage": "Обещание.",
      "width": 11,
      "height": 7,
      "spoolMax": 7,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.22,
        "ry": 0.5,
        "rw": 0.4,
        "rh": 0.32
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "           ",
        " ..B  B..B ",
        " .*B    R. ",
        " ..#    #  ",
        " .#     .B ",
        " .B    B.E ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 3,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B "
          ]
        },
        {
          "id": "p2",
          "stroke": "#ffd166",
          "x": 6,
          "y": 2,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B",
            "#"
          ]
        },
        {
          "id": "p_3_161",
          "stroke": "#e06c9f",
          "x": 6,
          "y": 4,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 3,
      "name": "Т2.3 Последние строки",
      "albumLine": "«Дим, что бы ни случилось, я найду дорогу домой по твоему свету...»",
      "winMessage": "Тайная II раскрыта!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.49,
        "ry": 0.07,
        "rw": 0.43,
        "rh": 0.68
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B  B.... ",
        " .#     R#. ",
        " .B     B.. ",
        " .       #* ",
        " E.B.   .B. ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B."
          ]
        },
        {
          "id": "p2",
          "stroke": "#b5ede7",
          "x": 5,
          "y": 1,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        },
        {
          "id": "p_3_378",
          "stroke": "#e06c9f",
          "x": 7,
          "y": 2,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        },
        {
          "id": "p_4_539",
          "stroke": "#b5ede7",
          "x": 3,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B#"
          ]
        }
      ]
    },
    {
      "chapter": 4,
      "name": "11. Ночное небо.",
      "albumLine": "Часто по вечерам он подходил к круглому окну на западной стороне башни.",
      "winMessage": "Отлично!",
      "width": 12,
      "height": 7,
      "spoolMax": 9,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.1352,
        "ry": 0.4098,
        "rw": 0.25,
        "rh": 0.2083
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B        ",
        " ...        ",
        " ...        ",
        " ..#    BE  ",
        " ...        ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#b7d7f0",
          "x": 6,
          "y": 1,
          "solvedX": 4,
          "solvedY": 1,
          "cells": [
            "B*",
            ".B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#ffd166",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 3,
          "cells": [
            "#.",
            "#B"
          ]
        },
        {
          "id": "p_3_928",
          "stroke": "#e06c9f",
          "x": 9,
          "y": 2,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "B."
          ]
        }
      ]
    },
    {
      "chapter": 4,
      "name": "12. Окно маяка.",
      "albumLine": "Старое окно маяка хранило следы сотен таких вечеров. Дим часами напролёт всматривался в тёмную даль в надежде увидеть ответный огонёк.",
      "winMessage": "Готово.",
      "width": 11,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.26,
        "ry": 0.07,
        "rw": 0.5,
        "rh": 0.3
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "           ",
        " ...   ... ",
        " .#B   R.B ",
        " ...    #. ",
        " ... #B  . ",
        " ...  E... ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#f5c2b8",
          "x": 5,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "*L",
            ".B"
          ]
        }
      ]
    },
    {
      "chapter": 4,
      "name": "13. Звёздная даль",
      "albumLine": "Сотни звёзд мерцали над морем, но они давно словно потеряли свой свет... И редкие пробегающие огоньки вдали исчезали так же быстро , как и появлялись...",
      "winMessage": "Сшито!",
      "width": 12,
      "height": 7,
      "spoolMax": 9,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.6421,
        "ry": 0.378,
        "rw": 0.2,
        "rh": 0.15
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B     .. ",
        " ...     .B ",
        " .B       . ",
        " .      B.B ",
        " ...  E     ",
        "            "
      ],
      "patches": [
        {
          "id": "p2",
          "stroke": "#f2e4ce",
          "x": 5,
          "y": 1,
          "solvedX": 7,
          "solvedY": 1,
          "cells": [
            "B.",
            " B"
          ]
        },
        {
          "id": "p1",
          "stroke": "#b5ede7",
          "x": 5,
          "y": 4,
          "solvedX": 5,
          "solvedY": 4,
          "cells": [
            "*B"
          ]
        },
        {
          "id": "p_3_805",
          "stroke": "#e06c9f",
          "x": 7,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B",
            "#"
          ]
        }
      ]
    },
    {
      "chapter": 4,
      "name": "14. Бинокль смотрителя",
      "albumLine": "Старый бинокль дрожал в его лапках, пока взгляд снова и снова скользил по линии горизонта.",
      "winMessage": "Бинокль собран!",
      "width": 11,
      "height": 7,
      "spoolMax": 9,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 9,
        "y2": 5
      },
      "crop": {
        "rx": 0.3613,
        "ry": 0.6074,
        "rw": 0.2859,
        "rh": 0.2382
      },
      "start": {
        "x": 1,
        "y": 5
      },
      "fixed": [
        "           ",
        " E.B   B.. ",
        " ###   R#. ",
        " .*.    *B ",
        " ...     . ",
        " ..B  B... ",
        "           "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#ffd166",
          "x": 4,
          "y": 2,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            ".L",
            ".B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#b7d7f0",
          "x": 6,
          "y": 2,
          "solvedX": 6,
          "solvedY": 4,
          "cells": [
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 4,
      "name": "15. Взгляд в бесконечность",
      "albumLine": "Иногда надежда становилась совсем тихой. Но её голос в сердце никогда не исчезал полностью.",
      "winMessage": "Глава III собрана!",
      "width": 12,
      "height": 7,
      "spoolMax": 10,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.2103,
        "ry": 0.1577,
        "rw": 0.5877,
        "rh": 0.4408
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B   B... ",
        " .#.    ..B ",
        " .*.    R   ",
        " ...      B ",
        " ...  E.    ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#ffd166",
          "x": 5,
          "y": 3,
          "solvedX": 6,
          "solvedY": 3,
          "cells": [
            "*L",
            "#B"
          ]
        },
        {
          "id": "p2",
          "stroke": "#b5ede7",
          "x": 7,
          "y": 3,
          "solvedX": 7,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        },
        {
          "id": "p_3_255",
          "stroke": "#e06c9f",
          "x": 7,
          "y": 4,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 5,
      "name": "Т3.1 Огонёк в тумане",
      "albumLine": "В одну особенно тихую ночь далеко за рифами вдруг вспыхнула едва заметная точка света.",
      "winMessage": "Надежда не гаснет!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0,
        "ry": 0.583,
        "rw": 0.5388,
        "rh": 0.4041
      },
      "start": {
        "x": 1,
        "y": 3
      },
      "fixed": [
        "            ",
        " B       B. ",
        " ..B     #. ",
        " .B      B. ",
        " .       .. ",
        " E..B  .B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 3,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            " #",
            "BL"
          ]
        },
        {
          "id": "p2",
          "stroke": "#ffd166",
          "x": 7,
          "y": 2,
          "solvedX": 7,
          "solvedY": 3,
          "cells": [
            "R.",
            ".B"
          ]
        },
        {
          "id": "p_3_793",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 1,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        },
        {
          "id": "p_4_388",
          "stroke": "#b5ede7",
          "x": 7,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            ".B"
          ]
        },
        {
          "id": "p_5_243",
          "stroke": "#d9e8b8",
          "x": 2,
          "y": 1,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "B."
          ]
        }
      ]
    },
    {
      "chapter": 5,
      "name": "Т3.2 Через всё море",
      "albumLine": "Маленький огонёк на горизонте не исчезал как обычно и будто отвечал лучу старого маяка.",
      "winMessage": "Огонёк надежды!",
      "width": 12,
      "height": 7,
      "spoolMax": 6,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.306,
        "ry": 0.5118,
        "rw": 0.4289,
        "rh": 0.3217
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B  B...B ",
        " ..#    R#. ",
        " ..B     #  ",
        " ..#    E#B ",
        " ...   .B.. ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 4,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B "
          ]
        },
        {
          "id": "p2",
          "stroke": "#b5ede7",
          "x": 6,
          "y": 2,
          "solvedX": 4,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        }
      ]
    },
    {
      "chapter": 5,
      "name": "Т3.3 Долгое ожидание",
      "albumLine": "Впервые за десять лет там вдали горел ответный огонёк...",
      "winMessage": "Финал истории собран!",
      "width": 12,
      "height": 7,
      "spoolMax": 8,
      "bounds": {
        "x1": 1,
        "y1": 1,
        "x2": 10,
        "y2": 5
      },
      "crop": {
        "rx": 0.2734,
        "ry": 0.1365,
        "rw": 0.4741,
        "rh": 0.3556
      },
      "start": {
        "x": 1,
        "y": 1
      },
      "fixed": [
        "            ",
        " ..B  B B*. ",
        " .#     R#. ",
        " .B     ##B ",
        " ...     #  ",
        " E..   B..B ",
        "            "
      ],
      "patches": [
        {
          "id": "p1",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 4,
          "solvedX": 6,
          "solvedY": 2,
          "cells": [
            ".L",
            "B "
          ]
        },
        {
          "id": "p_3_528",
          "stroke": "#e06c9f",
          "x": 5,
          "y": 2,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "#",
            "B"
          ]
        },
        {
          "id": "p_3_253",
          "stroke": "#e06c9f",
          "x": 6,
          "y": 2,
          "solvedX": 5,
          "solvedY": 2,
          "cells": [
            "##",
            "B "
          ]
        }
      ]
    }
  ]
};

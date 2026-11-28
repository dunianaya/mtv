/**
 * Data Channel TV Lengkap (Terestrial DVB-T2, FTA, & Feed Anti-Acak)
 * File ini diekspor untuk inisialisasi default sistem.
 */
const channels = [
  {
    "id": "sctv",
    "name": "SCTV HD",
    "code": "SCTV",
    "category": "Nasional",
    "group": "Emtek Group",
    "logo": "https://thumbor.prod.vidiocdn.com/kH-K9J4cROqL0TZrAyQhw7P5pBk=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/204/4e9f5c.png",
    "description": "SCTV Satu Untuk Semua. Siaran Resmi Live Streaming Vidio HD - Bebas Acak saat Timnas Indonesia, UCL & Premier League.",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "sctv-vidio-live",
        "name": "Server 1 (Official Live Feed HD)",
        "url": "https://www.vidio.com/live/204-sctv/embed?autoplay=true",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "sctv-rcti-proxy",
        "name": "Server 2 (Terrestrial Live Feed)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Frcti%2Findex.m3u8",
        "quality": "720p",
        "isProxyRequired": true
      }
    ]
  },
  {
    "id": "indosiar",
    "name": "Indosiar HD",
    "code": "INDOSIAR",
    "category": "Nasional",
    "group": "Emtek Group",
    "logo": "https://thumbor.prod.vidiocdn.com/0plBZ7Gso7gNBJxid9ksA8HMGxc=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/205/54ab19.png",
    "description": "Indosiar Luar Biasa. Siaran Resmi Live Streaming Vidio HD - Bebas Acak saat BRI Liga 1, Piala Presiden & Timnas Indonesia.",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "indosiar-vidio-live",
        "name": "Server 1 (Official Live Feed HD)",
        "url": "https://www.vidio.com/live/205-indosiar/embed?autoplay=true",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "indosiar-dens-live",
        "name": "Server 2 (Clean Terestrial Relay)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh207%2F01.m3u8",
        "quality": "720p",
        "isProxyRequired": true
      }
    ]
  },
  {
    "id": "moji",
    "name": "MOJI TV HD",
    "code": "MOJI",
    "category": "Nasional",
    "group": "Emtek Group",
    "logo": "https://thumbor.prod.vidiocdn.com/Bf_zW-Qk2c1gZ5z9T9yqK_b6Dlw=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/206/moji.png",
    "description": "Everyday is a MOJI Day. Tayangan Proliga Bola Voli, Premier League & hiburan generasi muda.",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "moji-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fmoji%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "moji-dens-direct",
        "name": "Server 2 (Direct Feed DensTV HD)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h207/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "moji-vidio-embed",
        "name": "Server 3 (Official Live Stream Embed)",
        "url": "https://www.vidio.com/live/206-moji/embed?autoplay=true",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      }
    ]
  },
  {
    "id": "antv",
    "name": "ANTV HD",
    "code": "ANTV",
    "category": "Nasional",
    "group": "VIVA Group",
    "logo": "https://thumbor.prod.vidiocdn.com/IRVkD3QGRzroJ4IZzXBpS-0MRls=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/782/e1af8b.png",
    "description": "ANTV Rame. Serial Drama India Terpopuler, Sinema Spesial dan Hiburan Keluarga Indonesia.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "antv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fantv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "antv-dens-direct",
        "name": "Server 2 (Direct Feed DensTV)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h07/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "metrotv",
    "name": "Metro TV HD",
    "code": "METRO",
    "category": "Berita",
    "group": "Media Group",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/MetroTV_2010.svg/512px-MetroTV_2010.svg.png",
    "description": "Knowledge to Elevate. Saluran Berita 24 Jam Terdepan, Investigasi dan Debat Politik Nasional.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "metro-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fmetrotv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "metro-dens",
        "name": "Server 2 (DensTV Direct Feed)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h12/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "tvone",
    "name": "tvOne HD",
    "code": "TVONE",
    "category": "Berita",
    "group": "VIVA Group",
    "logo": "https://thumbor.prod.vidiocdn.com/d_N0g-7iU_F-fV8Y_1a_f_0/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/783/tvone.png",
    "description": "Memang Beda! Berita Politik Hangat, ILC, Kabar Utama dan Siaran Langsung Olahraga.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "tvone-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Ftvone%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "tvone-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/tvone/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "tvri-nasional",
    "name": "TVRI Nasional",
    "code": "TVRI",
    "category": "Nasional",
    "group": "LPP TVRI",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/TVRI_logo_2019.svg/512px-TVRI_logo_2019.svg.png",
    "description": "Saluran Pemersatu Bangsa. Siaran Publik Nasional Menjangkau Pelosok Nusantara.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "tvri-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh208%2F01.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "tvri-dens",
        "name": "Server 2 (Official Live Stream)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h208/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "tvri-alt",
        "name": "Server 3 (TVRI Direct)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h17/01.m3u8",
        "quality": "720p",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "tvri-world",
    "name": "TVRI World HD",
    "code": "TVRIWORLD",
    "category": "Berita",
    "group": "LPP TVRI",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/TVRI_logo_2019.svg/512px-TVRI_logo_2019.svg.png",
    "description": "Indonesia to the World. Siaran Berita, Diplomasi & Budaya Nusantara Berbahasa Inggris.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "tvriworld-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fott-linear-hls.dens.tv%2Fs%2Fs31%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "tvriworld-direct",
        "name": "Server 2 (Direct Live Feed)",
        "url": "https://ott-linear-hls.dens.tv/s/s31/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "transtv",
    "name": "Trans TV HD",
    "code": "TRANSTV",
    "category": "Nasional",
    "group": "Transmedia",
    "logo": "https://thumbor.prod.vidiocdn.com/h5v7i9_1a_f_0/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/733/transtv.png",
    "description": "Milik Kita Bersama. Bioskop Trans TV Terlengkap, Brownis, Rumpi dan Acara Varietas Favorit.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "transtv-detik-official",
        "name": "Server 2 (Detik.com Direct Web)",
        "url": "https://20.detik.com/watch/livestreaming-transtv?smartautoplay=true",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "transtv-detik-proxy",
        "name": "Server 1 (Detik Live Streaming HD)",
        "url": "/api/stream/detik-embed?channel=transtv",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "transtv-proxy-auto",
        "name": "Server 3 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Ftranstv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "transtv-detik-direct",
        "name": "Server 4 (Detik Direct HLS Feed)",
        "url": "https://live.cnbcindonesia.com/transtv/smil:transtv.smil/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "trans7",
    "name": "Trans7 HD",
    "code": "TRANS7",
    "category": "Nasional",
    "group": "Transmedia",
    "logo": "https://thumbor.prod.vidiocdn.com/j6w8j9_1a_f_0/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/734/trans7.png",
    "description": "Trans7 Aktif, Cerdas & Menghibur. Siaran Resmi MotoGP, On The Spot & Lapor Pak!",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "trans7-detik-official",
        "name": "Server 2 (Detik.com Direct Web)",
        "url": "https://20.detik.com/watch/livestreaming-trans7?smartautoplay=true",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "trans7-detik-proxy",
        "name": "Server 1 (Detik Live Streaming HD)",
        "url": "/api/stream/detik-embed?channel=trans7",
        "quality": "1080p Auto",
        "isProxyRequired": false,
        "isEmbed": true
      },
      {
        "id": "trans7-proxy-auto",
        "name": "Server 3 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Ftrans7%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "trans7-detik-direct",
        "name": "Server 4 (Detik Direct HLS Feed)",
        "url": "https://live.cnbcindonesia.com/trans7/smil:trans7.smil/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "rcti",
    "name": "RCTI HD",
    "code": "RCTI",
    "category": "Nasional",
    "group": "MNC Media",
    "logo": "https://thumbor.prod.vidiocdn.com/9c-sEWp6Du7DoWDn56cjma0gMpY=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/665/337c4d.png",
    "description": "RCTI Kebanggaan Bersama Milik Kita. Ikatan Cinta, Indonesian Idol & Seputar iNews.",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "rcti-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Frcti%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "rcti-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/rcti/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "mnctv",
    "name": "MNCTV HD",
    "code": "MNCTV",
    "category": "Nasional",
    "group": "MNC Media",
    "logo": "https://thumbor.prod.vidiocdn.com/A4rNvFKdLq9QYWcA9c-uvL38=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/665/337c4d.png",
    "description": "Selalu di Hati. Tayangan Animasi Upin & Ipin, Family 100, Kontes Dangdut & Sinetron Pilihan.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "mnctv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fmnctv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "mnctv-skygo",
        "name": "Server 2 (Clean FTA Skygo Feed)",
        "url": "https://cdn4.skygo.mn/live/disk1/MNCTV/HLSv3-FTA/MNCTV.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "gtv",
    "name": "GTV HD",
    "code": "GTV",
    "category": "Nasional",
    "group": "MNC Media",
    "logo": "https://thumbor.prod.vidiocdn.com/g6zqJ5DAVvSGkXcs4US-vLY_pw=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/731/dd0793.png",
    "description": "Pilihan Terbaik Keluarga Indonesia. Animasi Naruto, SpongeBob, Reality Show & Super Deal.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "gtv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fgtv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "gtv-dens-direct",
        "name": "Server 2 (Clean Feed DensTV)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h11/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "inews",
    "name": "iNews TV HD",
    "code": "INEWS",
    "category": "Berita",
    "group": "MNC Media",
    "logo": "https://thumbor.prod.vidiocdn.com/m-8m1_1a_f_0/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/732/inews.png",
    "description": "Inspiring & Informative. Saluran Informasi, Siaran Olahraga Bulutangkis BWF & Berita Daerah.",
    "isAntiAcakBola": true,
    "featured": false,
    "sources": [
      {
        "id": "inews-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Finews%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "inews-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/inews/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "cnn-indonesia",
    "name": "CNN Indonesia HD",
    "code": "CNNID",
    "category": "Berita",
    "group": "Transmedia / Warner Bros",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/CNN_Indonesia_2015.svg/512px-CNN_Indonesia_2015.svg.png",
    "description": "Menampilkan Berita Terbaru, Terpercaya, dan Terverifikasi seputar Peristiwa Nasional dan Dunia.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "cnn-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Flive.cnbcindonesia.com%2Flivecnbc%2Fsmil%3Acnbctv.smil%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "cnn-direct",
        "name": "Server 2 (Transmedia Edge Feed)",
        "url": "https://live.cnbcindonesia.com/livecnbc/smil:cnbctv.smil/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "cnbc-indonesia",
    "name": "CNBC Indonesia HD",
    "code": "CNBCID",
    "category": "Berita",
    "group": "Transmedia / NBCUniversal",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/CNBC_Indonesia.svg/512px-CNBC_Indonesia.svg.png",
    "description": "Beyond Business. Berita Ekonomi Terkini, Pergerakan Saham, Pasar Modal, Finansial & Bisnis.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "cnbc-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Flive.cnbcindonesia.com%2Flivecnbc%2Fsmil%3Acnbctv.smil%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "cnbc-direct",
        "name": "Server 2 (Transmedia Edge Feed)",
        "url": "https://live.cnbcindonesia.com/livecnbc/smil:cnbctv.smil/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "garuda-tv",
    "name": "Garuda TV HD",
    "code": "GARUDA",
    "category": "Nasional",
    "group": "Garuda Media",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Garuda_TV_logo.svg/512px-Garuda_TV_logo.svg.png",
    "description": "Bersatu untuk Indonesia Maju. Saluran Televisi Berita, Edukasi & Kebudayaan Nusantara.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "garuda-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh10%2F01.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "garuda-dens",
        "name": "Server 2 (Direct Feed DensTV)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h10/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "rtv",
    "name": "RTV (Rajawali TV)",
    "code": "RTV",
    "category": "Nasional",
    "group": "Rajawali Corpora",
    "logo": "https://thumbor.prod.vidiocdn.com/B9B1v2q7bBq26-17t061K_Hw3F8=/230x230/filters:quality(70)/vidio-web-prod-livestreaming/uploads/livestreaming/square_image/779/rtv.png",
    "description": "Makin Cakep. Saluran Animasi Populer, Cerita Legenda dan Hiburan Keluarga Segar.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "rtv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Frtv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "rtv-dens",
        "name": "Server 2 (DensTV Direct Feed)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h10/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "btv",
    "name": "BTV (Berita Satu)",
    "code": "BTV",
    "category": "Berita",
    "group": "B Universe",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/BTV_Logo_2022.png/480px-BTV_Logo_2022.png",
    "description": "Bersatu Menginspirasi. Berita Terpercaya, Bisnis dan Dialog Eksklusif Tokoh Bangsa.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "btv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fbtv%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "btv-dens",
        "name": "Server 2 (DensTV Direct Feed)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h313/stream.m3u8?app_type=web&userid=lite&chname=BTV",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "nusantara-tv",
    "name": "Nusantara TV (NTV)",
    "code": "NTV",
    "category": "Nasional",
    "group": "NT Corp",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Nusantara_TV_logo_2021.svg/512px-Nusantara_TV_logo_2021.svg.png",
    "description": "Sahabat Pemirsa Indonesia. Berita Terkini Nusantara dan Budaya Daerah Seluruh Indonesia.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "ntv-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fnusantaratv.siar.us%2Fnusantaratv%2Flive%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "ntv-official",
        "name": "Server 2 (Official Live Stream)",
        "url": "https://nusantaratv.siar.us/nusantaratv/live/playlist.m3u8",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "wedosports",
    "name": "WedoSports HD",
    "code": "WEDOSPORTS",
    "category": "Bola",
    "group": "WedoTV Network",
    "logo": "https://wedotv.com/wp-content/uploads/2021/04/wedo-sports-logo.png",
    "description": "Siaran Langsung Sepak Bola Dunia, Balap Sepeda, Futsal & Olahraga Internasional 24 Jam.",
    "isAntiAcakBola": true,
    "featured": true,
    "sources": [
      {
        "id": "wedosports-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh71%2Fwedo_sport.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "wedosports-dens",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h71/wedo_sport.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "motorvision",
    "name": "Motorvision+ HD",
    "code": "MOTORVISION",
    "category": "Bola",
    "group": "Motorvision Group",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Motorvision_TV_Logo_2019.svg/512px-Motorvision_TV_Logo_2019.svg.png",
    "description": "Surga Pecinta Motorsport! Supercar, Balapan Reli, Motocross dan Ulasan Otomotif Dunia.",
    "isAntiAcakBola": true,
    "featured": false,
    "sources": [
      {
        "id": "motorvision-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh09%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "motorvision-dens",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h09/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "channel-jowo",
    "name": "Channel Jowo",
    "code": "JOWO",
    "category": "Hiburan",
    "group": "DensTV Network",
    "logo": "https://channeljowo.com/wp-content/uploads/2024/09/cropped-LOGO-CHANNEL-JOWO_04-1536x642.png",
    "description": "Saluran Tradisi Nusantara. Pagelaran Wayang Kulit, Campursari, Kethoprak & Dagelan Jawa.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "jowo-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayasd-1.dens.tv%2Fh%2Fh215%2FS1%2Fmnf.m3u8",
        "quality": "Auto",
        "isProxyRequired": true
      },
      {
        "id": "jowo-dens",
        "name": "Server 2 (Direct Feed DensTV)",
        "url": "https://op-flashcon-digdayasd-1.dens.tv/h/h215/S1/mnf.m3u8",
        "quality": "576p SD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "wedotv-movies",
    "name": "WedoTV Movies HD",
    "code": "WEDOMOVIES",
    "category": "Hiburan",
    "group": "WedoTV Network",
    "logo": "https://wedotv.com/wp-content/uploads/2021/04/wedo-movies-logo.png",
    "description": "Koleksi Film Bioskop Lengkap: Aksi, Komedi, Romansa & Horor Tanpa Biaya Berlangganan.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "wedomovies-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh70%2Fwedotv_movie.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "wedomovies-dens",
        "name": "Server 2 (Direct Feed DensTV)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h70/wedotv_movie.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "daai-tv",
    "name": "DAAI TV HD",
    "code": "DAAITV",
    "category": "Hiburan",
    "group": "Tzu Chi Foundation",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/DAAI_TV_logo.svg/512px-DAAI_TV_logo.svg.png",
    "description": "Televisi Cinta Kasih. Program Dokumenter Pencerahan, Lingkungan Hidup & Nilai Kemanusiaan.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "daai-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fop-flashcon-digdayahd-1.dens.tv%2Fh%2Fh16%2F01.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "daai-dens",
        "name": "Server 2 (Direct Feed DensTV)",
        "url": "https://op-flashcon-digdayahd-1.dens.tv/h/h16/01.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "daai-official",
        "name": "Server 3 (Official Live Stream)",
        "url": "https://pull.daaiplus.com/live-DAAIPLUS/live-DAAIPLUS_HD.m3u8",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "cartoon-network",
    "name": "Cartoon Network HD",
    "code": "CARTOON",
    "category": "Channel Luar",
    "group": "Warner Bros. Discovery",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/512px-Cartoon_Network_2010_logo.svg.png",
    "description": "Saluran animasi kartun legendaris dunia: Ben 10, Teen Titans Go, We Bare Bears, The Powerpuff Girls.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "cn-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fcdn4.skygo.mn%2Flive%2Fdisk1%2FCartoon_Network%2FHLSv3-FTA%2FCartoon_Network.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "cn-skygo",
        "name": "Server 2 (Clean Feed Direct)",
        "url": "https://cdn4.skygo.mn/live/disk1/Cartoon_Network/HLSv3-FTA/Cartoon_Network.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "disney-channel",
    "name": "Disney Channel HD",
    "code": "DISNEY",
    "category": "Channel Luar",
    "group": "The Walt Disney Company",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/2019_Disney_Channel_logo.svg/512px-2019_Disney_Channel_logo.svg.png",
    "description": "Serial petualangan keluarga, film remaja, kartun Disney dan hiburan anak-anak terpopuler dunia.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "disney-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F185.227.34.179%3A8080%2Fdisney-channel-hd%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "disney-stream1",
        "name": "Server 2 (Live Feed Direct HD)",
        "url": "http://185.227.34.179:8080/disney-channel-hd/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "disney-xd",
        "name": "Server 3 (Disney XD HD Proxy)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F185.227.34.179%3A8080%2Fdisney-xd%2Findex.m3u8",
        "quality": "720p Auto",
        "isProxyRequired": true
      },
      {
        "id": "disney-ger",
        "name": "Server 4 (European Direct Feed)",
        "url": "https://s6.hopslan.com/disneyX/index.m3u8",
        "quality": "720p",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "disney-junior",
    "name": "Disney Junior HD",
    "code": "DISNEYJR",
    "category": "Channel Luar",
    "group": "The Walt Disney Company",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Disney_Junior_2020.svg/512px-Disney_Junior_2020.svg.png",
    "description": "Program edukasi, dongeng ceria dan kartun untuk balita dan anak-anak usia dini: Mickey Mouse, Bluey.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "disneyjr-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F190.14.10.19%3A16000%2Fplay%2Fa02d%2Findex.m3u8",
        "quality": "720p Auto",
        "isProxyRequired": true
      },
      {
        "id": "disneyjr-stream1",
        "name": "Server 2 (Live Feed Direct)",
        "url": "http://190.14.10.19:16000/play/a02d/index.m3u8",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "hbo-hits",
    "name": "HBO Hits HD",
    "code": "HBO",
    "category": "Channel Luar",
    "group": "Home Box Office (HBO)",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/HBO_logo.svg/512px-HBO_logo.svg.png",
    "description": "Film bioskop blockbuster Hollywood terlengkap, film peraih Oscar dan serial drama sinematik terbaik.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "hbo-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F185.227.34.179%3A8080%2Fhbo-2-hd%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "hbo-stream1",
        "name": "Server 2 (Cinema HD Feed Direct)",
        "url": "http://185.227.34.179:8080/hbo-2-hd/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "hbo-stream2",
        "name": "Server 3 (HBO Plus Feed)",
        "url": "http://185.227.34.179:8080/hbo-3-hd/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "discovery-channel",
    "name": "Discovery Channel HD",
    "code": "DISCOVERY",
    "category": "Channel Luar",
    "group": "Warner Bros. Discovery",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Discovery_Channel_2019.svg/512px-Discovery_Channel_2019.svg.png",
    "description": "Dokumenter sains, eksplorasi alam liar, ekspedisi bertahan hidup, teknologi dan misteri dunia.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "discovery-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fsvs.itworkscdn.net%2Fasharqdiscoverylive%2Fasharqd.smil%2Fplaylist_dvr.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "discovery-live",
        "name": "Server 2 (Discovery HD Feed Direct)",
        "url": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "nickelodeon",
    "name": "Nickelodeon (Nick Jr) HD",
    "code": "NICK",
    "category": "Channel Luar",
    "group": "Paramount Global",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Nickelodeon_2009_logo.svg/512px-Nickelodeon_2009_logo.svg.png",
    "description": "Saluran kartun anak terfavorit: SpongeBob SquarePants, The Loud House, PAW Patrol, Avatar.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "nick-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fnickjr%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "nick-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/nickjr/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "natgeo",
    "name": "National Geographic HD",
    "code": "NATGEO",
    "category": "Channel Luar",
    "group": "Disney / National Geographic Partners",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Natgeologo.svg/512px-Natgeologo.svg.png",
    "description": "Eksplorasi geografi dunia, satwa liar, ekspedisi kedalaman samudera dan peradaban kuno bersejarah.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "natgeo-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F92.114.85.87%3A8006%2Fplay%2Fa00a%2Findex.m3u8",
        "quality": "720p Auto",
        "isProxyRequired": true
      },
      {
        "id": "natgeo-stream1",
        "name": "Server 2 (Live Stream Direct)",
        "url": "http://92.114.85.87:8006/play/a00a/index.m3u8",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "animax",
    "name": "Animax HD",
    "code": "ANIMAX",
    "category": "Anime",
    "group": "KC Global Media",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Animax_2016_logo.svg/512px-Animax_2016_logo.svg.png",
    "description": "Saluran anime 24 jam nonstop dari Jepang: Demon Slayer, Jujutsu Kaisen, Tokyo Revengers.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "animax-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fanimax%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "animax-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/animax/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "warner-tv",
    "name": "Warner TV HD",
    "code": "WARNER",
    "category": "Channel Luar",
    "group": "Warner Bros. Discovery",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Warner_TV_2015_logo.svg/512px-Warner_TV_2015_logo.svg.png",
    "description": "Serial pahlawan super DC, sitkom Hollywood legendaris dan sinema box office Warner Bros Studios.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "warner-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2Faflaxtv.xyz%3A8080%2FF33848%2Fcbd9779b%2F157594",
        "quality": "Auto",
        "isProxyRequired": true
      },
      {
        "id": "warner-stream1",
        "name": "Server 2 (Warner Feed Direct)",
        "url": "http://aflaxtv.xyz:8080/F33848/cbd9779b/157594",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "dw-english",
    "name": "DW English HD",
    "code": "DW",
    "category": "Channel Luar",
    "group": "Deutsche Welle",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Deutsche_Welle_symbol_2012.svg/512px-Deutsche_Welle_symbol_2012.svg.png",
    "description": "Saluran berita internasional independen Jerman dengan laporan investigasi global, sains dan budaya.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "dw-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fdwamdstream102.akamaized.net%2Fhls%2Flive%2F2015525%2Fdwstream102%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "dw-stream1",
        "name": "Server 2 (Official Live HD Direct)",
        "url": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "one-piece",
    "name": "One Piece 24/7 HD",
    "code": "ONEPIECE",
    "category": "Anime",
    "group": "Toei Animation",
    "logo": "https://images.pluto.tv/channels/5f7790b3ed0c88000720b241/colorLogoPNG_1731837233662.png",
    "description": "Maraton serial anime One Piece 24 jam nonstop! Petualangan Luffy dan kru Bajak Laut Topi Jerami mengarungi Grand Line.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "onepiece-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fjmp2.uk%2Fplu-5ff4b9ccf938f8000779eb99.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "onepiece-proxy-br",
        "name": "Server 2 (Proxy Server Backup Feed)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fjmp2.uk%2Fplu-624b1c8d4321e200073ee421.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "onepiece-direct",
        "name": "Server 3 (Direct Pluto Stream)",
        "url": "https://jmp2.uk/plu-5ff4b9ccf938f8000779eb99.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "dragon-ball",
    "name": "Dragon Ball & Anime Classics HD",
    "code": "DRAGONBALL",
    "category": "Anime",
    "group": "Toei Animation / Bird Studio",
    "logo": "https://images.pluto.tv/channels/5f12136385bccc00070142ed/colorLogoPNG_1777595293242.png",
    "description": "Saluran 24 jam anime aksi legendaris: Dragon Ball, Dragon Ball Z, Saint Seiya, dan pertarungan epik Son Goku.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "db-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fjmp2.uk%2Fplu-5dcde17bf6591d0009839e02.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "db-vision",
        "name": "Server 2 (Anime Vision Feed)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fd1ujfw1zyymzyd.cloudfront.net%2Fv1%2Fmaster%2F3722c60a815c199d9c0ef36c5b73da68a62b09d1%2Fcc-a6fukwkbxmex8%2Flive%2Ffast-channel-animevision-64527ec0%2Ffast-channel-animevision-64527ec0.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "db-classics",
        "name": "Server 3 (Anime Vision Classics Direct)",
        "url": "https://d82pyvmcw2kdc.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-swfivzrzwamaq/live/fast-channel-animevisionclassics-efc8dc6d/fast-channel-animevisionclassics-efc8dc6d.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "naruto",
    "name": "Naruto Shippuden 24/7 HD",
    "code": "NARUTO",
    "category": "Anime",
    "group": "Studio Pierrot",
    "logo": "https://images.pluto.tv/channels/64c92fea3c3344000869e8a9/colorLogoPNG.png",
    "description": "Saluran streaming 24 jam nonstop Naruto & Naruto Shippuden! Jurus ninja Desa Konoha, Perang Dunia Ninja ke-4 dan Sasuke.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "naruto-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fd21vn5eki5qsdi.cloudfront.net%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "naruto-pluto",
        "name": "Server 2 (Pluto Shippuden Stream)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fjmp2.uk%2Fplu-64c92f965580090008084968.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "naruto-direct",
        "name": "Server 3 (Direct Cloudfront Stream)",
        "url": "https://d21vn5eki5qsdi.cloudfront.net/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "max-anime",
    "name": "MAX Anime 24/7 HD",
    "code": "MAXANIME",
    "category": "Anime",
    "group": "KlicGo Media",
    "logo": "https://i.imgur.com/Oj3hEBh.jpg",
    "description": "Koleksi anime aksi terbaru, shonen, isekai dan serial animasi Jepang populer 24 jam nonstop.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "maxanime-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fcdnlive.klicgo.net%2Fmaxanime%2Flive%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "maxanime-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://cdnlive.klicgo.net/maxanime/live/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "nat-geo-wild",
    "name": "Nat Geo Wild HD",
    "code": "NATGEOWILD",
    "category": "Channel Luar",
    "group": "National Geographic Partners",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Nat_Geo_Wild_2018.svg/512px-Nat_Geo_Wild_2018.svg.png",
    "description": "Eksplorasi satwa liar terhebat di dunia, predator buas, kehidupan laut dalam dan keajaiban alam liar planet bumi.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "wild-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=http%3A%2F%2F92.114.85.87%3A8006%2Fplay%2Fa00b%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "wild-direct",
        "name": "Server 2 (Live Feed Direct HD)",
        "url": "http://92.114.85.87:8006/play/a00b/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "movies-thriller",
    "name": "Thrill & Movies Suspense HD",
    "code": "THRILLER",
    "category": "Channel Luar",
    "group": "Amagi Media Network",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Film_slate_icon.svg/512px-Film_slate_icon.svg.png",
    "description": "Koleksi film bioskop thriller menegangkan, aksi misteri, investigasi pembunuhan dan plot twist tak terduga 24 jam nonstop.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "thrill-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fproxy-v.rctiplus.id%2Flive%2Fweb%2Fthrill%2Findex.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "thrill-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://proxy-v.rctiplus.id/live/web/thrill/index.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "thrill-fast",
        "name": "Server 3 (Movies Thriller Fast)",
        "url": "https://shd-amg-fast.edgenextcdn.net/tx012/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "scream-tv",
    "name": "Scream TV (Horor & Thriller)",
    "code": "SCREAM",
    "category": "Channel Luar",
    "group": "Rakuten TV / Zylo",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Film_slate_icon.svg/512px-Film_slate_icon.svg.png",
    "description": "Saluran khusus pecinta horor, kisah mistis, rumah berhantu, jumpscare menyeramkan dan film horor cult klasik.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "scream-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Frakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv%2Fplaylist%2FrakutenAA-zylo-screamin-rakuten%2Fplaylist.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "scream-direct",
        "name": "Server 2 (Horror Feed Direct)",
        "url": "https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      },
      {
        "id": "scream-alt",
        "name": "Server 3 (Watch it Scream Feed)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fstream-us-east-1.getpublica.com%2Fplaylist.m3u8%3Fnetwork_id%3D2246",
        "quality": "720p Auto",
        "isProxyRequired": true
      }
    ]
  },
  {
    "id": "boomerang",
    "name": "Boomerang HD",
    "code": "BOOMERANG",
    "category": "Channel Luar",
    "group": "Warner Bros. Discovery",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Boomerang_2014_logo.svg/512px-Boomerang_2014_logo.svg.png",
    "description": "Saluran kartun nostalgia legendaris: Tom & Jerry, Scooby-Doo, Looney Tunes, The Flintstones, Pink Panther.",
    "isAntiAcakBola": false,
    "featured": true,
    "sources": [
      {
        "id": "boomerang-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fcdn4.skygo.mn%2Flive%2Fdisk1%2FBoomerang%2FHLSv3-FTA%2FBoomerang.m3u8",
        "quality": "1080p Auto",
        "isProxyRequired": true
      },
      {
        "id": "boomerang-direct",
        "name": "Server 2 (Clean Feed Direct)",
        "url": "https://cdn4.skygo.mn/live/disk1/Boomerang/HLSv3-FTA/Boomerang.m3u8",
        "quality": "1080p HD",
        "isProxyRequired": false
      }
    ]
  },
  {
    "id": "cartoonito",
    "name": "Cartoonito HD",
    "code": "CARTOONITO",
    "category": "Channel Luar",
    "group": "Warner Bros. Discovery",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Cartoonito_2021_logo.svg/512px-Cartoonito_2021_logo.svg.png",
    "description": "Saluran kartun ceria dan interaktif untuk anak-anak: Thomas & Friends, Batwheels, Cocomelon, Lucas the Spider.",
    "isAntiAcakBola": false,
    "featured": false,
    "sources": [
      {
        "id": "cartoonito-proxy-auto",
        "name": "Server 1 (Proxy Server Auto - Anti-CORS)",
        "url": "/api/stream/proxy?url=https%3A%2F%2Fboing.akamaized.net%2F6380673432112%2Feu-central-1%2F6284318116001%2FeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0Ijoib3dwbnN1LmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjI4NDMxODExNjAwMSIsImVobiI6ImJvaW5nLmFrYW1haXplZC5uZXQiLCJpc3MiOiJibGl2ZS1wbGF5YmFjay1zb3VyY2UtYXBpIiwic3ViIjoicGF0aG1hcHRva2VuIiwiYXVkIjpbIjYyODQzMTgxMTYwMDEiXSwianRpIjoiNjM4MDY3MzQzMjExMiJ9.WACYETOZxZYmZHRpxwRrATxVZQBdSoeaWdfhtLKx1kI%2Fplaylist-hls.m3u8",
        "quality": "720p Auto",
        "isProxyRequired": true
      },
      {
        "id": "cartoonito-direct",
        "name": "Server 2 (Direct Feed HD)",
        "url": "https://boing.akamaized.net/6380673432112/eu-central-1/6284318116001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0Ijoib3dwbnN1LmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjI4NDMxODExNjAwMSIsImVobiI6ImJvaW5nLmFrYW1haXplZC5uZXQiLCJpc3MiOiJibGl2ZS1wbGF5YmFjay1zb3VyY2UtYXBpIiwic3ViIjoicGF0aG1hcHRva2VuIiwiYXVkIjpbIjYyODQzMTgxMTYwMDEiXSwianRpIjoiNjM4MDY3MzQzMjExMiJ9.WACYETOZxZYmZHRpxwRrATxVZQBdSoeaWdfhtLKx1kI/playlist-hls.m3u8",
        "quality": "720p HD",
        "isProxyRequired": false
      }
    ]
  }
];

module.exports = channels;

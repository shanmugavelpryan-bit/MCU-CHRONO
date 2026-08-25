'use client';

import { useEffect, useState } from 'react';
import { createClient, getAuthRedirectUrl } from '@/lib/supabase/client';
import {
  Star,
  Check,
  X,
  AlertTriangle,
  User,
  ChevronDown,
  Film,
  SkipForward,
  X as CloseIcon,
  Mail,
  Shield,
} from 'lucide-react';
import { MCU_MEDIA_TOTAL } from '@/lib/mcuCounts';

interface MediaItem {
  id: number;
  number: string;
  type: string;
  title: string;
  badge?: string;
  rating: number;
  details?: string;
  typeColor: string;
  borderColor: string;
}

const MCU_MEDIA_LIST: MediaItem[] = [
  {
    id: 1771,
    number: '01',
    type: 'FILM',
    title: 'Captain America: The First Avenger',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.0,
    details: '2011 · 2 hrs 4 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 299437,
    number: '02',
    type: 'FILM',
    title: 'Captain Marvel',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.7,
    details: '2019 · 2 hrs 4 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 61550,
    number: '03',
    type: 'FILM',
    title: 'Iron Man',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.9,
    details: '2008 · 2 hrs 6 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 1724,
    number: '04',
    type: 'FILM',
    title: 'The Incredible Hulk',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.6,
    details: '2008 · 1 hrs 54 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 10138,
    number: '05',
    type: 'FILM',
    title: 'Iron Man 2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.9,
    details: '2010 · 2 hrs 42 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 10195,
    number: '06',
    type: 'FILM',
    title: 'Thor',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.0,
    details: '2011 · 1 hrs 55 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 24428,
    number: '07',
    type: 'FILM',
    title: 'The Avengers',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.0,
    details: '2012 · 2 hrs 23 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 1403,
    number: '08',
    type: 'SERIES',
    title: 'Agents of S.H.I.E.L.D.',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 7.5,
    details: '2011 · 7 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 76338,
    number: '09',
    type: 'FILM',
    title: 'Thor: The Dark World',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.7,
    details: '2013 · 1 hrs 52 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 118340,
    number: '10',
    type: 'FILM',
    title: 'Guardians of the Galaxy Vol. 1',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.0,
    details: '2014 · 2 hrs 1 min',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 100402,
    number: '11',
    type: 'FILM',
    title: 'Captain America: The Winter Soldier',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.7,
    details: '2014 · 2 hrs 16 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 61889,
    number: '12',
    type: 'SERIES',
    title: 'Daredevil',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.6,
    details: '2015 · 3 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 38472,
    number: '13',
    type: 'SERIES',
    title: 'Jessica Jones',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.8,
    details: '2015 · 3 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 68721,
    number: '14',
    type: 'FILM',
    title: 'Iron Man 3',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.1,
    details: '2013 · 2 hrs 10 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 283995,
    number: '15',
    type: 'FILM',
    title: 'Guardians of the Galaxy Vol. 2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.6,
    details: '2017 · 2 hrs 16 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 393201,
    number: '16',
    type: 'SERIES',
    title: 'I am Groot',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.7,
    details: '2022 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 99861,
    number: '17',
    type: 'FILM',
    title: 'Avengers: Age of Ultron',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2015 · 2 hrs 21 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 62126,
    number: '18',
    type: 'SERIES',
    title: 'Luke Cage',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 7.2,
    details: '2016 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 62127,
    number: '19',
    type: 'SERIES',
    title: 'Iron Fist',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 6.4,
    details: '2017 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 62285,
    number: '20',
    type: 'SERIES',
    title: 'The Defenders',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 7.2,
    details: '2017 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 284052,
    number: '21',
    type: 'FILM',
    title: 'Doctor Strange',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.5,
    details: '2016 · 1 hr 55 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 102899,
    number: '22',
    type: 'FILM',
    title: 'Ant-Man',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.2,
    details: '2015 · 1 hr 57 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 271110,
    number: '23',
    type: 'FILM',
    title: 'Captain America: Civil War',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.8,
    details: '2016 · 2 hrs 27 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 497698,
    number: '24',
    type: 'FILM',
    title: 'Black Widow',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.6,
    details: '2021 · 2 hrs 13 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 284054,
    number: '25',
    type: 'FILM',
    title: 'Black Panther',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2018 · 2 hrs 14 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 315635,
    number: '26',
    type: 'FILM',
    title: 'Spider-Man: Homecoming',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.4,
    details: '2017 · 2 hrs 13 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 68716,
    number: '27',
    type: 'SERIES',
    title: 'Inhumans',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 4.9,
    details: '2017 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 67178,
    number: '28',
    type: 'SERIES',
    title: 'The Punisher',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 8.4,
    details: '2017 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 67466,
    number: '29',
    type: 'SERIES',
    title: 'Runaways',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 6.8,
    details: '2017 · 3 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 66190,
    number: '30',
    type: 'SERIES',
    title: 'Cloak & Dagger',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 6.6,
    details: '2018 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 363088,
    number: '31',
    type: 'FILM',
    title: 'Ant-Man and the Wasp',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7,
    details: '2018 · 1 hr 58 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 284053,
    number: '32',
    type: 'FILM',
    title: 'Thor: Ragnarok',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.9,
    details: '2017 · 2 hr 10 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 299536,
    number: '33',
    type: 'FILM',
    title: 'Avengers: Infinity War',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.4,
    details: '2018 · 2 hr 29 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 299534,
    number: '34',
    type: 'FILM',
    title: 'Avengers: Endgame',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.4,
    details: '2019 · 3 hr 1 min',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 85271,
    number: '35',
    type: 'SERIES',
    title: 'WandaVision',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 7.9,
    details: '2021 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 88396,
    number: '36',
    type: 'SERIES',
    title: 'The Falcon and the Winter Soldier',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 8.4,
    details: '2021 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 429617,
    number: '37',
    type: 'FILM',
    title: 'Spider-Man: Far From Home',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2019 · 2 hr 10 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 557,
    number: '38',
    type: 'FILM',
    title: 'Spider-Man',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.4,
    details: '2002 · 2 hr 7 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 558,
    number: '39',
    type: 'FILM',
    title: 'Spider-Man 2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.4,
    details: '2004 · 2 hr 7 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 559,
    number: '40',
    type: 'FILM',
    title: 'Spider-Man 3',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.3,
    details: '2007 · 2 hr 19 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 1930,
    number: '41',
    type: 'FILM',
    title: 'The Amazing Spider-Man',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7,
    details: '2012 · 2 hr 16 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 102382,
    number: '42',
    type: 'FILM',
    title: 'The Amazing Spider-Man 2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.6,
    details: '2014 · 2 hr 22 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 335983,
    number: '43',
    type: 'FILM',
    title: 'Venom',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 6.6,
    details: '2018 · 1 hr 52 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 580489,
    number: '44',
    type: 'FILM',
    title: 'Venom: Let there be Carnage',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.9,
    details: '2021 · 1 hr 37 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 634649,
    number: '45',
    type: 'FILM',
    title: 'Spider-Man: No Way Home',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2021 · 2 hr 39 min',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 526896,
    number: '46',
    type: 'FILM',
    title: 'Morbius',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 5.1,
    details: '2022 · 1 hr 44 min',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 912649,
    number: '47',
    type: 'FILM',
    title: 'Venom: The Last Dance',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 6,
    details: '2024 · 1 hr 49 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 566525,
    number: '48',
    type: 'FILM',
    title: 'Shang-Chi and the Legend of the Ten Rings',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2021 · 2 hr 12 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 505642,
    number: '49',
    type: 'FILM',
    title: 'Black Panther: Wakanda Forever',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.6,
    details: '2022 · 2 hr 41 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 453395,
    number: '50',
    type: 'FILM',
    title: 'Doctor Strange in the Multiverse of Madness',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.8,
    details: '2022 · 2 hr 6 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 616037,
    number: '51',
    type: 'FILM',
    title: 'Thor: Love and Thunder',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.1,
    details: '2022 · 1 hr 59 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 539972,
    number: '52',
    type: 'FILM',
    title: 'Kraven the Hunter',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 5.5,
    details: '2024 · 2 hr 7 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 634492,
    number: '53',
    type: 'FILM',
    title: 'Madame Web',
    badge: 'RECOMMENDED FOR LATER MCU RELEASES',
    rating: 4.1,
    details: '2024 · 1 hr 56 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 324857,
    number: '54',
    type: 'FILM',
    title: 'Spider-Man: Into the Spider-verse',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 8.4,
    details: '2018 · 1 hr 56 mins · Animated Film',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 569094,
    number: '55',
    type: 'FILM',
    title: 'Spider-Man: Across the Spider-verse',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 8.5,
    details: '2023 · 2 hr 20 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 911916,
    number: '56',
    type: 'FILM',
    title: 'Spider-Man: Beyond the Spider-verse',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 0,
    details: '2027',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 88329,
    number: '57',
    type: 'SERIES',
    title: 'Hawkeye',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 7.4,
    details: '2021 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 84958,
    number: '58',
    type: 'SERIES',
    title: 'Loki',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.2,
    details: '2021 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 138502,
    number: '59',
    type: 'SERIES',
    title: 'X-Men 97',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 8.7,
    details: '2024 · 2 seasons · Animated Series',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 640146,
    number: '60',
    type: 'FILM',
    title: 'Ant-Man and the Wasp: Quantumania',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6,
    details: '2023 · 2 hr 5 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 91363,
    number: '61',
    type: 'SERIES',
    title: 'What If...?',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 7.3,
    details: '2021 · 3 seasons · Animated Series',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 2080,
    number: '62',
    type: 'FILM',
    title: 'X-Men Origins: Wolverine',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.5,
    details: '2009 · 1 hr 47 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 49538,
    number: '63',
    type: 'FILM',
    title: 'X-Men: First Class',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.7,
    details: '2011 · 2 hr 11 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36657,
    number: '64',
    type: 'FILM',
    title: 'X-Men',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.3,
    details: '2000 · 1 hr 44 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36658,
    number: '65',
    type: 'FILM',
    title: 'X-Men: X2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.4,
    details: '2003 · 2 hr 13 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36668,
    number: '66',
    type: 'FILM',
    title: 'X-Men: The Last Stand',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.6,
    details: '2006 · 1 hr 44 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 76170,
    number: '67',
    type: 'FILM',
    title: 'The Wolverine',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.7,
    details: '2013 · 2 hr 6 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 127585,
    number: '68',
    type: 'FILM',
    title: 'X-Men: Days of Future Past',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.9,
    details: '2014 · 2 hr 11 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 246655,
    number: '69',
    type: 'FILM',
    title: 'X-Men: Apocalypse',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 6.8,
    details: '2016 · 2 hr 22 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 320288,
    number: '70',
    type: 'FILM',
    title: 'X-Men: Dark Phoenix',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.7,
    details: '2019 · 1 hr 54 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 340102,
    number: '71',
    type: 'FILM',
    title: 'The New Mutants',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 5.3,
    details: '2020 · 1 hr 34 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 263115,
    number: '72',
    type: 'FILM',
    title: 'Logan',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8.1,
    details: '2017 · 2 hr 17 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36647,
    number: '73',
    type: 'FILM',
    title: 'Blade',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 7.1,
    details: '1998 · 2 hrs',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 293660,
    number: '74',
    type: 'FILM',
    title: 'Deadpool',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8,
    details: '2016 · 1 hr 48 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 383498,
    number: '75',
    type: 'FILM',
    title: 'Deadpool 2',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.6,
    details: '2018 · 1 hr 59 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36586,
    number: '76',
    type: 'FILM',
    title: 'Blade II',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 6.7,
    details: '2002 · 1 hr 57 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 36648,
    number: '77',
    type: 'FILM',
    title: 'Blade Trinity',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.8,
    details: '2004 · 1 hr 52 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 9480,
    number: '78',
    type: 'FILM',
    title: 'Daredevil',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.3,
    details: '2003 · 1 hr 43 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 9947,
    number: '79',
    type: 'FILM',
    title: 'Elektra',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 4.7,
    details: '2005 · 1 hr 37 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 533535,
    number: '80',
    type: 'FILM',
    title: 'Deadpool and Wolverine',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.5,
    details: '2024 · 2 hr 8 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 447365,
    number: '81',
    type: 'FILM',
    title: 'Guardians of the Galaxy Vol. 3',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.9,
    details: '2023 · 2 hr 29 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 92749,
    number: '82',
    type: 'SERIES',
    title: 'Moon Knight',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 7.3,
    details: '2022 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 138501,
    number: '83',
    type: 'SERIES',
    title: 'Agatha All Along',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 7.2,
    details: '2024 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 524434,
    number: '84',
    type: 'FILM',
    title: 'Eternals',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.2,
    details: '2021 · 2 hr 37 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 92783,
    number: '85',
    type: 'SERIES',
    title: 'She Hulk: Attorney at Law',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.2,
    details: '2022 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 92782,
    number: '86',
    type: 'SERIES',
    title: 'Ms. Marvel',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 6.2,
    details: '2022 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 609681,
    number: '87',
    type: 'FILM',
    title: 'The Marvels',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.4,
    details: '2023 · 1 hr 45 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 114472,
    number: '88',
    type: 'SERIES',
    title: 'Secret Invasion',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.8,
    details: '2023 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 122226,
    number: '89',
    type: 'SERIES',
    title: 'Echo',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 5.9,
    details: '2024 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 202555,
    number: '90',
    type: 'SERIES',
    title: 'Daredevil: Born Again',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 8.1,
    details: '2025 · 2 seasons',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 822119,
    number: '91',
    type: 'FILM',
    title: 'Captain America: Brave New World',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 5.6,
    details: '2025 · 1 hr 58 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 114471,
    number: '92',
    type: 'SERIES',
    title: 'Ironheart',
    badge: 'RECOMMENDED FOR DOOMSDAY',
    rating: 4.5,
    details: '2025 · 1 season',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 986056,
    number: '93',
    type: 'FILM',
    title: 'Thunderbolts',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 7.1,
    details: '2025 · 2 hr 6 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 9738,
    number: '94',
    type: 'FILM',
    title: 'Fantastic Four',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 5.7,
    details: '2005 · 1 hr 32 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 1979,
    number: '95',
    type: 'FILM',
    title: 'Fantastic Four: Rise of the Silver Surfer',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 5.6,
    details: '2007 · 1 hr 32 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 617126,
    number: '96',
    type: 'FILM',
    title: 'The Fantastic Four: First steps',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 6.8,
    details: '2025 · 1 hr 55 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 969681,
    number: '97',
    type: 'FILM',
    title: 'Spider-Man: Brand New Day',
    badge: 'ESSENTIAL FOR DOOMSDAY',
    rating: 8,
    details: '2026 · 2 hr 30 mins',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
  {
    id: 1003596,
    number: '98',
    type: 'FILM',
    title: 'Avengers: Doomsday',
    rating: 0,
    details: '2026',
    typeColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    borderColor: 'hover:border-emerald-500/40',
  },
];

export default function MCUPage() {
  const [user, setUser] = useState<any>(null);
  const [watchedIds, setWatchedIds] = useState<number[]>([]);
  const [skippedIds, setSkippedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoginWarning, setShowLoginWarning] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [favoriteCharacter, setFavoriteCharacter] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const unwatchedCount = Math.max(
    0,
    MCU_MEDIA_TOTAL - watchedIds.length
  );

  const broadcastProgress = (nextWatchedIds: number[]) => {
    window.dispatchEvent(
      new CustomEvent('mcu-progress-updated', {
        detail: {
          watchedCount: nextWatchedIds.length,
          unwatchedCount: Math.max(
            0,
            MCU_MEDIA_TOTAL - nextWatchedIds.length
          ),
        },
      })
    );
  };

  const supabase = createClient();

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getAuthRedirectUrl('/auth/callback'),
      },
    });

    if (error) {
      console.error('Google sign-in error:', error.message);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();

    setShowAccountMenu(false);
    setShowProfile(false);
    setShowSettings(false);
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'Marvel Fan';

  const userEmail = user?.email || 'No email available';

  const favoriteCharacterDisplay =
    favoriteCharacter.trim() ||
    user?.user_metadata?.favorite_mcu_character ||
    'Not set yet';

  const avatarUrl =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture;

  const closePanels = () => {
    setShowProfile(false);
    setShowSettings(false);
  };

  const saveProfileSettings = async () => {
    if (!user) return;

    setSavingProfile(true);

    const nextDisplayName = displayNameInput.trim();
    const nextFavoriteCharacter = favoriteCharacter.trim();

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: nextDisplayName,
          name: nextDisplayName,
          favorite_mcu_character: nextFavoriteCharacter,
        },
      });

      if (error) {
        throw error;
      }

      const refreshedUser =
        data.user ??
        (await supabase.auth.getUser()).data.user;

      if (refreshedUser) {
        setUser(refreshedUser);

        setDisplayNameInput(
          refreshedUser.user_metadata?.full_name ||
            refreshedUser.user_metadata?.name ||
            user.email?.split('@')[0] ||
            ''
        );

        setFavoriteCharacter(
          refreshedUser.user_metadata?.favorite_mcu_character ||
            nextFavoriteCharacter ||
            ''
        );
      }

      localStorage.setItem(
        'mcu-profile-name',
        nextDisplayName
      );
    } catch (error) {
      console.error(
        'Error saving profile settings:',
        error
      );

      localStorage.setItem(
        'mcu-profile-name',
        nextDisplayName
      );

      setDisplayNameInput(nextDisplayName);
      setFavoriteCharacter(nextFavoriteCharacter);
    } finally {
      setSavingProfile(false);
    }
  };

  useEffect(() => {
    const nextName =
      user?.user_metadata?.full_name ||
      user?.user_metadata?.name ||
      user?.email?.split('@')[0] ||
      localStorage.getItem('mcu-profile-name') ||
      '';

    setDisplayNameInput(nextName);
  }, [user]);

  useEffect(() => {
    const initAuth = async () => {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      setUser(currentUser);

      if (currentUser) {
        await fetchUserProgress(currentUser.id);
      } else {
        setLoading(false);
      }
    };

    initAuth();

    const {
      data: authListener,
    } = supabase.auth.onAuthStateChange(
      (_, session) => {
        const currentUser = session?.user ?? null;

        setUser(currentUser);

        if (currentUser) {
          fetchUserProgress(currentUser.id);
        } else {
          setWatchedIds([]);
          setSkippedIds([]);
          setLoading(false);
        }
      }
    );

    return () =>
      authListener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setFavoriteCharacter(
      user?.user_metadata?.favorite_mcu_character || ''
    );
  }, [user]);

  const fetchUserProgress = async (userId: string) => {
    setLoading(true);

    const { data, error } = await supabase
      .from('watchlist')
      .select('media_id, watched, skipped')
      .eq('user_id', userId);

    if (data && !error) {
      const watched = data
        .filter((item) => item.watched)
        .map((item) => item.media_id);

      const skipped = data
        .filter((item) => item.skipped)
        .map((item) => item.media_id);

      setWatchedIds(watched);
      setSkippedIds(skipped);

      broadcastProgress(watched);
    }

    setLoading(false);
  };

  const toggleWatched = async (
    mediaId: number,
    title: string = ''
  ) => {
    if (!user) {
      setShowLoginWarning(true);
      return;
    }

    const isCurrentlyWatched =
      watchedIds.includes(mediaId);

    const newWatchedState =
      !isCurrentlyWatched;

    const nextWatchedIds = newWatchedState
      ? [...watchedIds, mediaId]
      : watchedIds.filter(
          (id) => id !== mediaId
        );

    const nextSkippedIds = newWatchedState
      ? skippedIds.filter(
          (id) => id !== mediaId
        )
      : skippedIds;

    setWatchedIds(nextWatchedIds);

    if (newWatchedState) {
      setSkippedIds(nextSkippedIds);
    }

    broadcastProgress(nextWatchedIds);

    const { error } =
      await supabase.from('watchlist').upsert(
        {
          user_id: user.id,
          media_id: mediaId,
          title,
          watched: newWatchedState,
          skipped: false,
        },
        {
          onConflict: 'user_id, media_id',
        }
      );

    if (error) {
      console.error(
        'Error saving watched status:',
        error?.message || error
      );

      fetchUserProgress(user.id);
    }
  };

  const toggleSkipped = async (
    mediaId: number,
    title: string = ''
  ) => {
    if (!user) {
      setShowLoginWarning(true);
      return;
    }

    const isCurrentlySkipped =
      skippedIds.includes(mediaId);

    const newSkippedState =
      !isCurrentlySkipped;

    const nextSkippedIds = newSkippedState
      ? [...skippedIds, mediaId]
      : skippedIds.filter(
          (id) => id !== mediaId
        );

    const nextWatchedIds = newSkippedState
      ? watchedIds.filter(
          (id) => id !== mediaId
        )
      : watchedIds;

    setSkippedIds(nextSkippedIds);

    if (newSkippedState) {
      setWatchedIds(nextWatchedIds);
    }

    broadcastProgress(nextWatchedIds);

    const { error } =
      await supabase.from('watchlist').upsert(
        {
          user_id: user.id,
          media_id: mediaId,
          title,
          watched: false,
          skipped: newSkippedState,
        },
        {
          onConflict: 'user_id, media_id',
        }
      );

    if (error) {
      console.error(
        'Error saving skipped status:',
        error?.message || error
      );

      fetchUserProgress(user.id);
    }
  };

  return (
    <main className="min-h-screen bg-[#090a0f] text-slate-100 p-6 md:p-12 font-sans">

      {/* LOGIN WARNING */}
      {showLoginWarning && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={() =>
            setShowLoginWarning(false)
          }
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-amber-500/30 bg-[#11131d] p-5 shadow-2xl shadow-black/40"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-950/60 border border-amber-500/30">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[0.35em] text-amber-500 uppercase">
                  Warning
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-100">
                  Please log in to save your progress.
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Sign in to keep your watched and
                  skipped movies synced across sessions.
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() =>
                  setShowLoginWarning(false)
                }
                className="rounded-md border border-amber-500/40 bg-amber-950/60 px-4 py-2 text-sm font-semibold text-amber-300 transition hover:bg-amber-900/70 hover:text-amber-200"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="max-w-5xl mx-auto mb-8 flex justify-between items-center border-b border-slate-800/80 pb-4">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">
          <div className="bg-red-600 px-3 py-1 font-black text-xl text-white rounded italic tracking-tighter">
            MARVEL
          </div>

          <h1 className="text-xl font-bold tracking-wide hidden sm:block">
            Cinematic Universe Guide
          </h1>
        </div>

        {/* PROFILE MODAL */}
        {showProfile && user && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            onClick={closePanels}
          >
            <div
              className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-[#11131d] shadow-2xl"
              onClick={(event) =>
                event.stopPropagation()
              }
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
                    Account
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-white">
                    Your Profile
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closePanels}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5">

                {/* PROFILE INFO */}
                <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#0d0e17] p-4">

                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="h-16 w-16 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600 text-2xl font-black">
                      {displayName
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold text-white">
                      {displayName}
                    </h3>

                    <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Mail className="h-3.5 w-3.5" />

                      <span className="truncate">
                        {userEmail}
                      </span>
                    </div>
                  </div>
                </div>

                {/* STATS */}
                <div className="mt-4 grid grid-cols-2 gap-3">

                  <div className="rounded-xl border border-slate-800 bg-[#0d0e17] p-4">
                    <Film className="h-5 w-5 text-emerald-400" />

                    <p className="mt-2 text-2xl font-black text-white">
                      {watchedIds.length}
                    </p>

                    <p className="text-xs text-slate-500">
                      Watched movies
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0d0e17] p-4">
                    <SkipForward className="h-5 w-5 text-rose-400" />

                    <p className="mt-2 text-2xl font-black text-white">
                      {skippedIds.length}
                    </p>

                    <p className="text-xs text-slate-500">
                      Skipped movies
                    </p>
                  </div>
                </div>

                {/* FAVORITE CHARACTER */}
                <div className="mt-4 rounded-xl border border-slate-800 bg-[#0d0e17] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
                    Favorite MCU Character
                  </p>

                  <p className="mt-2 text-sm font-semibold text-white">
                    {favoriteCharacterDisplay}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    You can set or change this in Settings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS MODAL */}
        {showSettings && user && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            onClick={closePanels}
          >
            <div
              className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-800 bg-[#11131d] shadow-2xl"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              {/* SETTINGS HEADER */}
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500">
                    Preferences
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-white">
                    Settings
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closePanels}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 p-5">

                {/* PROFILE DETAILS */}
                <div className="rounded-xl border border-slate-800 bg-[#0d0e17] p-4">

                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-red-400" />

                    <div>
                      <p className="font-semibold text-slate-100">
                        Profile Details
                      </p>

                      <p className="text-xs text-slate-500">
                        Name, email, and your favorite MCU character.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">

                    {/* NAME */}
                    <div className="rounded-lg border border-slate-800 bg-[#11131d] px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wider text-slate-500">
                        Name
                      </p>

                      <input
                        value={displayNameInput}
                        onChange={(event) =>
                          setDisplayNameInput(
                            event.target.value
                          )
                        }
                        placeholder="Your name"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090a0f] px-3 py-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-500/50"
                      />
                    </div>

                    {/* EMAIL */}
                    <div className="rounded-lg border border-slate-800 bg-[#11131d] px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white truncate">
                        {userEmail}
                      </p>
                    </div>

                    {/* FAVORITE CHARACTER */}
                    <div className="rounded-lg border border-slate-800 bg-[#11131d] px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wider text-slate-500">
                        Favorite MCU Character
                      </p>

                      <input
                        value={favoriteCharacter}
                        onChange={(event) =>
                          setFavoriteCharacter(
                            event.target.value
                          )
                        }
                        placeholder="For example: Iron Man"
                        className="mt-2 w-full rounded-lg border border-slate-700 bg-[#090a0f] px-3 py-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-500/50"
                      />
                    </div>

                    {/* SAVE */}
                    <button
                      type="button"
                      onClick={saveProfileSettings}
                      disabled={savingProfile}
                      className="w-full rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {savingProfile
                        ? 'Saving...'
                        : 'Save Profile'}
                    </button>
                  </div>
                </div>


                {/* PROGRESS SYNC */}
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0d0e17] p-4">

                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-emerald-400" />

                    <div>
                      <p className="font-semibold text-slate-100">
                        Progress Sync
                      </p>

                      <p className="text-xs text-slate-500">
                        Your watch progress is synced to your account.
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-bold uppercase text-emerald-400">
                    ON
                  </span>
                </div>

                {/* PROGRESS */}
                <div className="rounded-xl border border-slate-800 bg-[#0d0e17] p-4">

                  <p className="text-sm font-semibold text-slate-100">
                    Your progress
                  </p>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{
                        width: `${Math.min(
                          100,
                          (watchedIds.length /
                            Math.max(
                              1,
                              MCU_MEDIA_TOTAL
                            )) *
                            100
                        )}%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {watchedIds.length} watched ·{' '}
                    {unwatchedCount} remaining
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOVIE LIST */}
      <section className="max-w-5xl mx-auto space-y-3">

        {loading ? (
          <p className="text-center text-slate-500 my-8">
            Loading saved progress...
          </p>
        ) : (
          MCU_MEDIA_LIST.map((item) => {

            const isWatched =
              watchedIds.includes(item.id);

            const isSkipped =
              skippedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`group flex items-center justify-between p-4 rounded-xl bg-[#0d0e17] border border-slate-800/80 transition-all duration-200 ${item.borderColor} ${
                  isWatched
                    ? 'opacity-80'
                    : isSkipped
                    ? 'opacity-50'
                    : ''
                }`}
              >

                {/* MOVIE INFORMATION */}
                <div className="flex items-center gap-4 min-w-0">

                  {/* NUMBER */}
                  <span className="text-slate-500 font-semibold text-sm w-6 text-right">
                    {item.number}
                  </span>

                  {/* TYPE */}
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs border ${item.typeColor}`}
                  >
                    {item.type}
                  </div>

                  {/* TITLE + INFO */}
                  <div className="min-w-0">

                    <div className="flex items-center gap-2 flex-wrap">

                      <h3
                        className={`text-base font-semibold ${
                          isWatched
                            ? 'line-through text-slate-400'
                            : 'text-slate-100'
                        }`}
                      >
                        {item.title}
                      </h3>

                      {item.badge && (
                        <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded bg-amber-950/60 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />

                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* RATING + DETAILS */}
                    <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">

                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />

                      <span className="font-bold text-amber-400">
                        {item.rating.toFixed(1)}
                      </span>

                      {item.details && (
                        <>
                          <span className="text-slate-600">
                            ·
                          </span>

                          <span className="text-slate-400 italic">
                            {item.details}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2 ml-4">

                  {/* WATCHED */}
                  <button
                    onClick={() =>
                      toggleWatched(
                        item.id,
                        item.title
                      )
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 border ${
                      isWatched
                        ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
                        : 'bg-[#131522] text-slate-400 border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    WATCHED
                  </button>

                  {/* SKIP */}
                  <button
                    onClick={() =>
                      toggleSkipped(
                        item.id,
                        item.title
                      )
                    }
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 border ${
                      isSkipped
                        ? 'bg-rose-950/80 text-rose-400 border-rose-500/50'
                        : 'bg-[#131522] text-slate-400 border-slate-800 hover:text-rose-400 hover:border-rose-500/30'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                    SKIP
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </main>
  );
}
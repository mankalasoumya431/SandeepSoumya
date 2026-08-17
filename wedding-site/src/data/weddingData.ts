import type { WeddingData } from '../types/wedding';

/**
 * Single source of truth for all wedding-specific content.
 * Swap the values in this file to reuse the site for a different wedding —
 * no component code needs to change.
 */
export const weddingData: WeddingData = {
  couple: {
    groom: {
      personName: 'Sandeep',
      personTelugu: 'సందీప్',
      parents: 'Son of Sri. Sreenivasulu & Smt. Vijaya Lakshmi',
      parentsTelugu: 'శ్రీ ఉప్పుగళ్ల శ్రీనివాసులు - శ్రీమతి విజయ లక్ష్మి దంపతుల కుమారుడు',
    },
    bride: {
      personName: 'Soumya',
      personTelugu: 'సౌమ్య',
      parents: 'Daughter of Sri. Nagaraju& Smt. Jyothsna',
      parentsTelugu: 'శ్రీ మాంకాల నాగరాజు - శ్రీమతి  జ్యోత్స్న దంపతుల కుమార్తె',
    },
  },

  invitationHeading: "You're Invited",

  sacredText: 'ॐ శ్రీ గణేశాయ నమః',
  sacredTransliteration: 'Om Sri Ganeshaya Namah',

  invitationMessage:
    'With the blessings of our elders and the grace of the almighty, we joyfully invite you to be a part of our wedding celebrations as we begin our journey together.',

  weddingDate: '2026-09-04',
  weddingDisplayDate: '4th September 2026',
  weddingDay: 'Sunday',
  weddingTime: '10:35 AM',

  events: [
    {
      id: 'muhurtham',
      title: 'Wedding Muhurtham',
      teluguTitle: 'ముహూర్తం',
      description:
        'The sacred wedding rites performed at the auspicious hour, uniting two souls in the presence of family and Agni.',
      audience: 'All invited guests',
      date: '2026-09-04',
      startTime: '10:35',
      endTime: '11:45',
      displayDate: '4th September 2026 · Sunday',
      displayTime: '10:35 AM',
      
    },
    {
      id: 'reception',
      title: 'Reception',
      teluguTitle: 'రిసెప్షన్',
      description:
        'An evening of celebration, fine dining and dancing as we honour the newly married couple.',
      audience: 'All invited guests',
      date: '2026-09-05',
      startTime: '19:00',
      endTime: '22:00',
      displayDate: '5th september 2026 · Saturday',
      displayTime: '7:00 PM onwards',
    },
  
  ],

  dressCode: [
    {
      eventId: 'haldi',
      eventTitle: 'Haldi',
      teluguTitle: 'పసుపు',
      palette: 'Yellows & marigold',
      swatches: ['#E7A824', '#F2C94C', '#C98A1F'],
    },
    {
      eventId: 'reception',
      eventTitle: 'Reception',
      teluguTitle: 'రిసెప్షన్',
      palette: 'Aqua, peach, cream',
      swatches: ['#5FA6A0', '#F1B79C', '#F7EBD8'],
    },
    {
      eventId: 'muhurtham',
      eventTitle: 'Muhurtham',
      teluguTitle: 'ముహూర్తం',
      palette: 'Temple red & gold',
      swatches: ['#7A1F2B', '#B8860B', '#5A1420'],
    },
  ],
venue:  [
  {
    name: 'Manda Ram Reddy Convention',
    teluguName: 'మందా రాంరెడ్డి కన్వెన్షన్',
    addressLines: [
      'Manda Ram Reddy Convention',
      'Champapet',
      'Hyderabad, Telangana',
    ],
    mapQuery: 'Manda Ram Reddy Convention, Champapet, Hyderabad, Telangana',
  mapEmbedQuery: 'Manda Ram Reddy Convention, Champapet, Hyderabad, Telangana',
    venue: 'Wedding'
  },
  {
    name: 'Sai Ram Convention',
    teluguName: 'సాయిరాం కన్వెన్షన్',
    addressLines: [
      'Sai Ram Convention',
      'Sri Nagar Colony',
      'Jangoan, Telangana',
    ],
    mapQuery: 'Sai Ram Convention, Sri Nagar Colony, Jangaon, Telangana',
  mapEmbedQuery: 'Sai Ram Convention, Sri Nagar Colony, Jangaon, Telangana',
    venue:'Reception'
  },
],

  // Configure once here — every component reads from this single value.
  // Drop a wide couple photo at public/images/couple.jpg and set:
   heroPhotoUrl: '/images/couple.jpeg',
  youtubeUrl: null,

  hashtag: '#sandeepWedsSoumya',
};

export default weddingData;

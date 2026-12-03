import type { NewsItem, EventItem, Album } from './strapi'

// Fallback so the demo runs without Strapi. Replaced by real data once the CMS is up.
export const news: NewsItem[] = [
  { slug: 'ccp-announces-50th-president-2026', title: 'Ceylon College of Physicians announces its 50th President for 2026', publishedDate: '2026-01-10', category: 'Highlights', excerpt: 'The College welcomes its new President as it begins the final year of its 59th academic session.', body: 'The Ceylon College of Physicians has announced its 50th President for 2026.\n\nThe new office bearers will lead the College through the 59th academic session and into its 60th anniversary year.' },
  { slug: 'young-physician-forum', title: 'Young Physicians’ Forum draws record attendance', publishedDate: '2026-03-02', category: 'News', excerpt: 'Early-career physicians gathered for a day of case discussions and mentoring.', body: 'The Young Physicians’ Forum brought together early-career physicians from across the island.\n\nSessions covered clinical reasoning, research and career pathways.' },
  { slug: 'infectious-diseases-forum', title: 'Infectious Diseases Forum shares national guidance update', publishedDate: '2026-05-18', category: 'News', excerpt: 'Updated guidance for physicians managing seasonal outbreaks.', body: 'The Infectious Diseases Forum presented updated clinical guidance.\n\nSlides and recordings will be shared with members.' },
  { slug: 'ccp-60-journey-begins', title: 'The road to 60: a year of celebration begins', publishedDate: '2026-10-01', category: 'Highlights', excerpt: 'From a lecture series to a gala dinner, the College marks six decades of service.', body: 'In 2027 the College turns 60.\n\nA year-long programme of lectures, publications and community events will celebrate six decades of internal medicine in Sri Lanka.' },
]

export const events: EventItem[] = [
  { slug: 'college-lecture-dec', title: 'College Lecture', series: 'College Lecture', startDate: '2026-12-12T18:00:00+05:30', venue: 'CCP Auditorium, Rajagiriya', description: 'Monthly College Lecture on a topic of national importance.' },
  { slug: 'book-club-dec', title: 'Book Club', series: 'Book Club', startDate: '2026-12-19T17:00:00+05:30', venue: 'CCP Library', description: 'An evening of books beyond the clinic.' },
  { slug: 'young-physician-forum-jan', title: 'Young Physicians’ Forum', series: 'Young Physician Forum', startDate: '2027-01-09T09:00:00+05:30', venue: 'CCP Auditorium, Rajagiriya', description: 'Case-based learning and mentoring for early-career physicians.' },
  { slug: 'anniversary-gala', title: '60th Anniversary Celebration', series: 'Other', startDate: '2027-01-15T18:30:00+05:30', venue: 'To be announced', description: 'Six decades of the Ceylon College of Physicians.' },
  { slug: 'specialty-update-feb', title: 'Specialty Update: Cardiology', series: 'Specialty Update', startDate: '2027-02-13T09:00:00+05:30', venue: 'CCP Auditorium, Rajagiriya', description: 'The latest in cardiology practice for the general physician.' },
]

export const albums: Album[] = [
  { slug: 'agm', title: 'Annual General Meeting', date: '2026-03-01', description: 'Highlights from the AGM.', photos: [] },
  { slug: 'orations', title: 'Memorial Orations', date: '2026-06-15', description: 'Orations and award presentations.', photos: [] },
  { slug: 'regional', title: 'Regional Academic Sessions', date: '2026-08-20', description: 'Taking the College to the regions.', photos: [] },
  { slug: 'history', title: 'March of Time', date: '1967-01-15', description: 'Archive photographs from the College’s history.', photos: [] },
]

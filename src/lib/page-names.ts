/** Each page's title in browser tabs and search results. Pages people search for name the town. */
export const pageNames: Record<string, string> = { about:'Dr. Robert Melton, audiologist in Pagosa Springs', hearing:'Hearing exams and hearing aids in Pagosa Springs', tinnitus:'Tinnitus treatment in Pagosa Springs', cognition:'Hearing & cognition in Pagosa Springs', services:'Audiology services in Pagosa Springs', 'hearing-aids':'Hearing aids in Pagosa Springs', 'earwax-removal':'Earwax removal in Pagosa Springs', 'terms-and-conditions':'Terms and conditions', resources:'Patient resources and insurance', contact:'Contact our clinic in Pagosa Springs', book:'Book a hearing exam in Pagosa Springs', privacy:'Privacy policy', accessibility:'Accessibility', assessment:'Private tinnitus check in' };
export const homeTitle = { en: 'Audiologist in Pagosa Springs | Hearing & Tinnitus Solutions', es: 'Audiólogo en Pagosa Springs | Hearing & Tinnitus Solutions' };
/** Page name plus clinic name. Search engines cut titles near 70 characters, so long ones use the clinic's short name. */
export function fullTitle(name: string) {
  const full = `${name} | Hearing & Tinnitus Solutions`;
  return full.length > 70 ? `${name} | HTS Audiology` : full;
}

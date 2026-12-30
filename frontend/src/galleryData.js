import galleryContent from './galleryContent.json';

export const galleryConcepts = galleryContent.concepts;
export const galleryStyles = galleryContent.styles;
export const getGalleryConcept = (id) => galleryConcepts.find((concept) => concept.id === id);

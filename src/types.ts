export type Language = 'en' | 'de';

export interface Screenshot {
  id: string;
  titleEn: string;
  titleDe: string;
  category: 'gameplay' | 'environment' | 'concept';
  url: string;
  captionEn: string;
  captionDe: string;
}

export interface Devlog {
  id: string;
  date: string;
  titleEn: string;
  titleDe: string;
  summaryEn: string;
  summaryDe: string;
  categoryEn: string;
  categoryDe: string;
  readTime: string;
  contentEn: string;
  contentDe: string;
}

export interface Feature {
  id: string;
  icon: string;
  titleEn: string;
  titleDe: string;
  descriptionEn: string;
  descriptionDe: string;
  detailEn: string;
  detailDe: string;
  highlight: string;
}

export interface Region {
  id: string;
  nameEn: string;
  nameDe: string;
  otherNames: string;
  associatedEverseed: string;
  biomeEn: string;
  biomeDe: string;
  storyRoleEn: string;
  storyRoleDe: string;
  locationsEn: string[];
  locationsDe: string[];
  colorTheme: string;
}

export interface Character {
  id: string;
  name: string;
  roleEn: string;
  roleDe: string;
  factionEn: string;
  factionDe: string;
  descriptionEn: string;
  descriptionDe: string;
  quoteEn: string;
  quoteDe: string;
}

export interface MagicAbility {
  id: string;
  everseed: 'Verdantis' | 'Florsica' | 'Hydrielle' | 'Mycellix' | 'Echo';
  nameEn: string;
  nameDe: string;
  type: string;
  descriptionEn: string;
  descriptionDe: string;
}

export interface Boss {
  id: string;
  nameEn: string;
  nameDe: string;
  region: string;
  typeEn: string;
  typeDe: string;
  descriptionEn: string;
  descriptionDe: string;
  rewardEn: string;
  rewardDe: string;
}

export interface SystemSpec {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  directX: string;
  storage: string;
  soundCard: string;
  notesEn: string;
  notesDe: string;
}

export interface TimelineEvent {
  id: string;
  eraEn: string;
  eraDe: string;
  year: string;
  titleEn: string;
  titleDe: string;
  descriptionEn: string;
  descriptionDe: string;
  keyFigure: string;
  location: string;
  iconName: string;
}

export interface GameMetadata {
  title: string;
  subtitleEn: string;
  subtitleDe: string;
  developer: string;
  publisher: string;
  releaseDateEn: string;
  releaseDateDe: string;
  steamUrl: string;
  steamAppId: string;
  genresEn: string[];
  genresDe: string[];
  platforms: string[];
  tags: string[];
}

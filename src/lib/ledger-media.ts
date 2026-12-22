import { BASE_PATH } from "@/lib/aldergate-data";

const at = (file: string) => `${BASE_PATH}/media/office/${file}`;

/** Office photos from the free Ledgerhouse template. Premium pages only. */
export const OFFICE = {
  TWO_ADVISORS: at("two-advisors.webp"),
  SOLO_OWNER: at("solo-owner.webp"),
  TWO_PARTNERS: at("two-partners.webp"),
  GROWING_TEAM: at("growing-team.webp"),
  BOOKS_AT_DESK: at("books-at-desk.webp"),
  SIGNING_RETURNS: at("signing-returns.webp"),
  TEAM_TALK: at("team-talk.webp"),
  NUMBERS_ON_SCREEN: at("numbers-on-screen.webp"),
  CLIENT_SMILING: at("client-smiling.webp"),
  SMALL_TEAM: at("small-team.webp"),
  THROUGH_GLASS: at("through-glass.webp"),
  CLIENT_MEETING: at("client-meeting.webp"),
  ACROSS_A_TABLE: at("across-a-table.webp"),
  ADVISOR_AND_CLIENT: at("advisor-and-client.webp"),
  CALM_IN_A_CROWD: at("calm-in-a-crowd.webp"),
  ELENA: at("elena.webp"),
  RUTH: at("ruth.webp"),
  MARK: at("mark.webp"),
  TOM: at("tom.webp"),
  PAPER_STACKS: at("paper-stacks.webp"),
  HANDING_OVER: at("handing-over.webp"),
  LAPTOP_REVIEW: at("laptop-review.webp"),
  SIGNING_LETTER: at("signing-letter.webp"),
  WINDOW_VIDEO: at("office-window.mp4"),
  WINDOW_POSTER: at("office-window.webp"),
} as const;

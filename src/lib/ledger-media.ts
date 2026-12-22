import { BASE_PATH } from "@/lib/aldergate-data";

const at = (file: string) => `${BASE_PATH}/media/office/${file}`;

/** Office photos from the free Ledgerhouse template. Premium pages only. */
export const OFFICE = {
  TWO_ADVISORS: at("two-advisors.jpg"),
  SOLO_OWNER: at("solo-owner.jpg"),
  TWO_PARTNERS: at("two-partners.jpg"),
  GROWING_TEAM: at("growing-team.jpg"),
  BOOKS_AT_DESK: at("books-at-desk.jpg"),
  SIGNING_RETURNS: at("signing-returns.jpg"),
  TEAM_TALK: at("team-talk.jpg"),
  NUMBERS_ON_SCREEN: at("numbers-on-screen.jpg"),
  CLIENT_SMILING: at("client-smiling.jpg"),
  SMALL_TEAM: at("small-team.jpg"),
  THROUGH_GLASS: at("through-glass.jpg"),
  CLIENT_MEETING: at("client-meeting.jpg"),
  ACROSS_A_TABLE: at("across-a-table.jpg"),
  ADVISOR_AND_CLIENT: at("advisor-and-client.jpg"),
  CALM_IN_A_CROWD: at("calm-in-a-crowd.jpg"),
  ELENA: at("elena.jpg"),
  RUTH: at("ruth.jpg"),
  MARK: at("mark.jpg"),
  TOM: at("tom.jpg"),
  PAPER_STACKS: at("paper-stacks.jpg"),
  HANDING_OVER: at("handing-over.jpg"),
  LAPTOP_REVIEW: at("laptop-review.jpg"),
  SIGNING_LETTER: at("signing-letter.jpg"),
  WINDOW_VIDEO: at("office-window.mp4"),
  WINDOW_POSTER: at("office-window.jpg"),
} as const;

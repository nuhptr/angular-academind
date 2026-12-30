/**
 * Domain contract representing a team member who can own tasks.
 */
export interface User {
  /** Unique identifier for the user. */
  id: string;
  /** Full display name shown in the sidebar and task header. */
  name: string;
  /** Two-letter initials displayed inside the user avatar badge. */
  initials: string;
}

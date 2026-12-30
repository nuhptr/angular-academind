/**
 * Represents a team member who can own tasks in the routing demo.
 */
export interface User {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly initials: string;
}

import type { BoardMember } from "./types";

// Only verified, consenting senior faculty members with official institutional
// email addresses and affiliated institutional profile URLs should be added here.
// Displaying unverified or fictional board members violates ISSN India & COPE guidelines.
//
// Example entry shape:
// {
//   name: "Prof. / Dr. Full Name",
//   role: "board-member", // "editor-in-chief" | "associate-editor" | "board-member"
//   designation: "Professor / Senior Lecturer",
//   department: "Department of ...",
//   field: "Subject Specialization",
//   affiliation: "University Name, Full Institutional Postal Address",
//   country: "Country",
//   email: "name@university.edu",
//   profileUrl: "https://university.edu/faculty/name",
// }
export const board: BoardMember[] = [];

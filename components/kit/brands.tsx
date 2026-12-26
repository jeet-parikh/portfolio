import { DM_Sans, Inter, Zilla_Slab } from "next/font/google";
import type { Experience } from "@/data/experience";

// Stand-ins set in type, close to each wordmark. Swap in the official files
// here, and the three fonts can go.
const dmSans = DM_Sans({ subsets: ["latin"], weight: "700", preload: false });
const inter = Inter({ subsets: ["latin"], weight: "800", preload: false });
const zilla = Zilla_Slab({ subsets: ["latin"], weight: "700", preload: false });

export function Wordmark({ id }: { id: Experience["id"] }) {
  switch (id) {
    case "databricks":
      return (
        <span className={`mark mark-databricks ${dmSans.className}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z" />
          </svg>
          databricks
        </span>
      );
    case "ycs":
      return (
        <span className="mark mark-ycs">
          <svg viewBox="0 0 24 36" aria-hidden="true">
            <path d="M13 0h11L11 36H0z" />
          </svg>
          <span>
            yale computer <br />
            society
          </span>
        </span>
      );
    case "bloomberg":
      return (
        <span className={`mark mark-bloomberg ${inter.className}`}>
          Bloomberg
        </span>
      );
    case "ctrltrial":
      return (
        <span className={`mark mark-ctrltrial ${inter.className}`}>
          <span>Ctrl</span>Trial
        </span>
      );
    case "pariglo":
      return <span className="mark mark-pariglo">Pariglo</span>;
    case "utah":
      return (
        <span className={`mark mark-utah ${zilla.className}`}>
          University <br />
          of Utah
        </span>
      );
  }
}

import { redirect } from "next/navigation";

/** Legacy route: the former cinema player duplicated the film catalogue. */
export default function CinemaPage() {
  redirect("/media/movies");
}

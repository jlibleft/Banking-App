import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Libelty Bnaking App" },
    { name: "description", content: "Dupa dupa dupa" },
  ];
}

export default function Home() {
  return <Welcome />;
}

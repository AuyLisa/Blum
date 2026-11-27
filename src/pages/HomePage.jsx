import Hero from "../components/Hero";
import Bestsellers from "../components/Bestsellers";
import Catalog from "../components/Catalog";
import Services from "../components/Services";
import Questions from "../components/Questions";
import Contacts from "../components/Contacts";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Bestsellers />
      <Catalog />
      <Services />
      <Questions />
      <Contacts />
    </>
  );
}

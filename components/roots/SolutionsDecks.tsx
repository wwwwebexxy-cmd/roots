import Image from "next/image";

const imageDecks = [
  [
    { src: "/assets/roots-solution-drawings.webp", label: "Technical planning" },
    { src: "/assets/roots-solution-survey.webp", label: "Site preparation" },
    { src: "/assets/roots-solution-materials.webp", label: "Material coordination" },
  ],
  [
    { src: "/assets/roots-solution-construction.webp", label: "Construction" },
    { src: "/assets/roots-solution-commissioning.webp", label: "Commissioning" },
    { src: "/assets/roots-solution-maintenance.webp", label: "Maintenance" },
  ],
];

export function SolutionsDecks() {
  return (
    <div className="solutions-decks" aria-hidden="true">
      {imageDecks.map((deck, groupIndex) => (
        <div className="solution-deck" key={groupIndex}>
          {deck.map((card, index) => (
            <div
              className="solution-image-card"
              key={card.src}
              style={{ animationDelay: `-${index * 3 + groupIndex * 1.5}s` }}
            >
              <Image src={card.src} alt="" fill sizes="(max-width: 800px) 90vw, 40vw" />
              <span className="solution-caption">{card.label}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

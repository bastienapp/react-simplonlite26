  const briefsList = [
    {
      id: 34,
      title: "Projet WishMeGift",
      description:
        "Vous allez mettre en pratique vos connaissances Angular ou React dans un projet de groupe",
      image:
        "https://www.aventbirthday.fr/wp-content/uploads/WISHLIST-400x267.jpeg",
    },
    {
      id: 12,
      title: "React 1 - Les composants",
      description:
        "Découvre l'utilisation des composants d'interface avec la bibliothèque React.",
      image:
        "https://cdn.prod.website-files.com/660739d2e6e8ec9445dd91a2/663a23b85674bf63a39c5af4_react%20native%20logo.webp",
    },
    {
      id: 97,
      title: "Angular 1 - Les composants",
      description:
        "Découvre l'utilisation des composants d'interface avec le framework Angular.",
    },
  ];

export function findAll() {

  return briefsList;
}

export function findById(id: number) {

  return briefsList.find((eachBrief) => eachBrief.id === id);
}
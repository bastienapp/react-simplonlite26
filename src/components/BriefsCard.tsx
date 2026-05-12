// soit un type soit une interface
interface BriefsProps {
  title: string;
  description: string;
  image?: string;
}

// props : c'est un objet qui contient les données en entrée de mon composant
function BriefsCard(props: BriefsProps) {
  return (
    <article>
      <img
        src={props.image ? props.image : "https://placehold.co/308x200"}
        alt="Titre du brief"
      />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </article>
  );
}

export default BriefsCard;

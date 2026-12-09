interface Props {
  etapes: string[];
  actuelle: number;
}

export function ListeEtapes({ etapes, actuelle }: Props) {
  return (
    <ol className="mt-12 grid gap-7 text-xl lg:text-2xl">
      {etapes.map((texte, i) => {
        const numero = i + 1;
        const active = numero === actuelle;
        return (
          <li key={texte} className="flex items-center gap-5">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-seashell text-lg font-bold ${
                active ? 'bg-seashell text-cardinal' : ''
              }`}
            >
              {numero}
            </span>
            <span className={active ? 'font-bold' : 'opacity-90'}>{texte}</span>
          </li>
        );
      })}
    </ol>
  );
}
export function BadgeEtape({ actuelle, total }: { actuelle: number; total: number }) {
  return (
    <span className="whitespace-nowrap rounded-full bg-xhantous px-3 py-1 text-xs font-semibold text-cardinal">
      Étape {actuelle} sur {total}
    </span>
  );
}
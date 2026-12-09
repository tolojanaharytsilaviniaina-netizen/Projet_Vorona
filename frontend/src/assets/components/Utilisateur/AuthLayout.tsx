import type { ReactNode } from 'react';
import etoileSeashell from "../../etoile-seashell.png";
import etoilesxhantous from "../../etoile-xhantous.png";

import { Logo } from './Logo';



export function AuthLayout({ gauche, children }: { gauche: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Panneau rouge : 45 % */}
    <aside className="relative flex flex-col overflow-hidden bg-cardinal p-8 text-seashell md:basis-[45%] md:p-14 lg:p-20">
  {/* Décors */}
 

       <img
          src={etoilesxhantous}
          alt=""
          aria-hidden="true"
          className="absolute -bottom-56 right-16 h-96 w-96"
        />
       <img
          src={etoileSeashell}
          alt=""
          aria-hidden="true"
          className="absolute bottom-16 left-2/4 h-20 w-20"
        />

  <div className="relative z-10 flex flex-1 flex-col items-start">
    <Logo />
    <div className="my-10 md:my-auto">{gauche}</div>
  </div>
</aside>

      {/* Zone formulaire : 55 % */}
<main className="relative flex flex-1 items-center justify-center overflow-hidden bg-seashell p-6 md:p-10 lg:p-16">
  <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-xhantous" />
  <div className="relative z-10 flex w-full justify-center">{children}</div>
</main>
    </div>
  );
}
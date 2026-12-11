import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";
import { onOpenCookieSettings, setCookieChoice, useCookieChoice, type CookieChoice } from "@/lib/cookieConsent";

export function CookieBanner() {
  const choice = useCookieChoice();
  const [mounted, setMounted] = useState(false);
  const [reopened, setReopened] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => onOpenCookieSettings(() => setReopened(true)), []);

  function decide(v: CookieChoice) {
    setCookieChoice(v);
    setReopened(false);
  }

  if (!mounted || (choice && !reopened)) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-[60] animate-fade-up">
      <div className="bg-card border border-border rounded-2xl shadow-card p-5">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-energy/20 flex items-center justify-center shrink-0">
            <Cookie className="h-5 w-5 text-brand-dark" />
          </div>
          <div className="text-sm text-foreground/80">
            <p className="font-semibold text-foreground mb-1">Respect de votre vie privée</p>
            <p>
              Nous utilisons des cookies uniquement pour afficher la carte Google Maps. Vous pouvez accepter ou refuser,
              et changer d'avis à tout moment via « Gérer les cookies » en bas de page.{" "}
              <Link to="/confidentialite" className="underline hover:text-energy">En savoir plus</Link>
            </p>
            {choice && (
              <p className="mt-2 text-xs text-muted-foreground">
                Choix actuel : cookies {choice === "accept" ? "acceptés" : "refusés"}.
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-2 justify-end">
          <Button variant="outline" size="sm" onClick={() => decide("refuse")}>Refuser</Button>
          <Button variant="energy" size="sm" onClick={() => decide("accept")}>Accepter</Button>
        </div>
      </div>
    </div>
  );
}

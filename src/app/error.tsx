"use client";

import { useEffect } from "react";
import { Button } from "@components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: Readonly<ErrorProps>) {
  useEffect(() => {
    console.warn("Error capturado por ErrorBoundary:", error.message);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 px-4 text-center">
      <h2 className="text-2xl font-bold text-gray-900">
        Algo salió mal al cargar esta sección
      </h2>
      <p className="text-sm text-gray-600 max-w-md">
        No pudimos completar la solicitud en este momento. Puedes intentar
        recargar este bloque sin perder tu carrito.
      </p>
      <Button
        type="button"
        onClick={() => reset()}
        className="justify-center px-6"
      >
        Intentar de nuevo
      </Button>
    </div>
  );
}

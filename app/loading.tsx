import React from "react";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-primary-500 font-bold animate-pulse tracking-widest uppercase text-xs">
          Cargando Ganasys Pro...
        </p>
      </div>
    </div>
  );
}

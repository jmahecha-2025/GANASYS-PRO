import React from "react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-dark-border bg-dark-card pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:p-4">
          GANASYS PRO &nbsp;
          <code className="font-bold text-primary-500 underline">Estructura Base Inicial</code>
        </p>
      </div>

      <div className="relative flex place-items-center mt-20">
        <h1 className="text-6xl font-bold tracking-tight text-center">
          Gestión Ganadera <br />
          <span className="text-primary-500">Premium</span>
        </h1>
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left mt-20 gap-6">
        <div className="group rounded-3xl border border-dark-border px-8 py-6 transition-all hover:border-primary-500/30 hover:bg-white/[0.02]">
          <h2 className="mb-3 text-2xl font-semibold">
            Dashboard{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm text-dark-muted">
            Visualiza estadísticas y métricas en tiempo real.
          </p>
        </div>

        <div className="group rounded-3xl border border-dark-border px-8 py-6 transition-all hover:border-primary-500/30 hover:bg-white/[0.02]">
          <h2 className="mb-3 text-2xl font-semibold">
            Ganado{" "}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm text-dark-muted">
            Administra tu hato de forma eficiente.
          </p>
        </div>
      </div>
    </main>
  );
}

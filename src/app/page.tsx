export default function Home() {
  const version = process.env.APP_VERSION ?? 'dev';

  return (
    <main className="container">
      <h1>test-december-9-9-52pm</h1>
      <p>{"test diciembre 9:52pm"}</p>
      <dl>
        <dt>Propietario</dt>
        <dd>{"user:default/moia94"}</dd>
        <dt>Versión</dt>
        <dd>
          <code>{version}</code>
        </dd>
      </dl>
      <p className="hint">
        Servicio generado con el golden path de Next.js del portal interno.
        Edita <code>src/app/page.tsx</code> para empezar.
      </p>
    </main>
  );
}

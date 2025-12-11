export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Next 16 Generators Starter</h1>
      <p>
        This project is pre-wired with multiple code generators for a senior
        frontend workflow: modules, routes/menus, API clients, forms, i18n,
        icons, barrels, and CI config.
      </p>
      <p>
        Try running <code>npm run gen:module user</code> to scaffold a new
        module and route.
      </p>
    </div>
  );
}

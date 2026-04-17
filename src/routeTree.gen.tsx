import { RootRoute } from "@tanstack/react-router";

export const rootRoute = new RootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>lary-platform</title>
      </head>
      <body>
        <IndexPage />
      </body>
    </html>
  );
}

function IndexPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">lary-platform</h1>
      <p className="mt-4 text-gray-500">Powered by TanStack Start</p>
    </div>
  );
}

export const routeTree = rootRoute;

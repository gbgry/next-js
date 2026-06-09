This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Top level Files and Folder Architecture
   - `.next/` -> this folder is to run your build
   - `app/` -> This folder is used for routing
   - `node_module` -> Dependency listed here
   - `public/` -> Static files and folders which is publically acceptable

   -`.gitignore` -> Git exclusion list
   -`AGENTS.md` -> Instructions to AI Agents
   -`biome.json` -> works as a linter
   -`CLAUDE.md` -> Claude code agent config


   - `package.json` -> Maintains the dependency

   - `next.config.ts` -> Configuration for Next.js
   - `next-end.d.ts` -> TypeScript declaration file for Next.js

   - `.env` -> Default environment
   - `.env.local` -> Local server(git ignored)
   - `.env.prodution` -> Production server(git ignored)
   - `.env.development` -> development environment(git ignored)


   - `middleware.ts` 



## Routing Files
- Names -> `layout,page,loading,error,not-found, global-error ,router(.ts,.js), default, template`
-Each route file must contain a default export react component


``` jsx

//layout.tsx,template.tsx,error,tsx,loading.tsx,not-found.tsx,page.tsx
<Layout>
<Template>
<ErrorBoundary fallback={<Error />}>
<Suspense fallback={<Loading />}>
<ErrorBoundry fallback={<NotFound />}>
<Page />
</ErrorBoundry>
</Suspense>
</ErrorBoundary>
</Template>
</Layout>


//layout.tsx, page.tsx

<Layout>
<ErrorBoundary fallback={<Error />}>
<ErrorBoundary fallback={<NotFound />}>
<Page />
</ErrorBoundary>
</ErrorBoundary>
<Layout/>


// /app/layout.tsx, page.tsx
// /app/about/layout.tsx,page.tsx

//current Url: /about-us
<Layout>              // app/layout.tsx
<ErrorBoundary fallback={<Error />}>    //global default
<ErrorBoundry fallback={<NotFound />}>  //error global
<Layout>         // /app/about-us/layout.tsx
<ErrorBoundary fallback= {<NotFound />}> //error global
<Page>                // /app/about-us/page.tsx            
</ErrorBoundary>
</Layout>
</ErrorBoundry>
</ErrorBoundary>
</Layout>
import { MainNav } from "@/components/main-nav";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MainNav />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 pb-16">
        {children}
      </main>
    </>
  );
}

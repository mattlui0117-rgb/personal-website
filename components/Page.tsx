import Header from "./Header";

export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="page">{children}</main>
      <footer className="footer">© {new Date().getFullYear()} Matthew Lui</footer>
    </>
  );
}

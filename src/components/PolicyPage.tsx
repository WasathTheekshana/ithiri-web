import Footer from "./Footer";
import Nav from "./Nav";

type Props = {
  title: string;
  effective?: string;
  blocks: React.ReactNode[];
};

export default function PolicyPage({ title, effective, blocks }: Props) {
  return (
    <>
      <Nav />
      <main id="main" className="legal">
        <h1 className="title">{title}</h1>
        {effective && <p className="effective">{effective}</p>}
        {blocks}
      </main>
      <Footer />
    </>
  );
}

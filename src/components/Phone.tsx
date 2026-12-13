import Image from "next/image";

type Props = {
  /** File name in /public/screens, without .png. */
  screen: string;
  /** A dark-mode version, shown when the visitor's device is dark. */
  darkScreen?: string;
  alt: string;
  preload?: boolean;
  className?: string;
};

/** A plain iPhone frame around a real screenshot from the app. */
export default function Phone({ screen, darkScreen, alt, preload, className }: Props) {
  const sizes = "(max-width: 900px) 70vw, 330px";
  return (
    <div className={`phone ${className ?? ""}`}>
      <div className="phone-screen">
        <Image
          src={`/screens/${screen}.png`}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={darkScreen ? "only-light" : undefined}
        />
        {darkScreen && (
          <Image src={`/screens/${darkScreen}.png`} alt={alt} fill sizes={sizes} preload={preload} className="only-dark" />
        )}
      </div>
    </div>
  );
}

import Image from 'next/image';

// Header component - displays app branding and TMDB attribution
// Shows logo on desktop, title, and required TMDB disclaimer
export default function Header() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-2 px-4">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 w-full items-center sm:items-start">
          {/* TMDB logo - visible on all screen sizes */}
          <div className="relative w-[50px] h-[50px]">
            <Image
              src="\blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"
              fill
              alt="Screenshots of the dashboard showing desktop version"
            />
          </div>
          {/* Required TMDB attribution text */}
          <p className="text-center sm:text-left">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
        {/* App title */}
        <div className="relative flex flex-col items-center gap-3 text-center">
          <img className="" src="/Six_Degrees_BG_no_bg.png" />
          <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-xs text-6xl font-semibold leading-10 tracking-tight text-shadow-sky-500">
            Six Degrees
          </h1>
        </div>
      </main>
    </div>
  );
}
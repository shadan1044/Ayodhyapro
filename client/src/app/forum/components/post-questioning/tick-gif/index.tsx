import Image from 'next/image';

const GreenTick = () => (
  <div>
    <Image priority
      src="/assets/gifs/green-tick.gif" // Replace with the path to your GIF
      alt="Description of GIF"
      width={140} // Set the width
      height={140} // Set the height
      unoptimized // Important to avoid Next.js optimization for GIFs
    />
  </div>
);

export default GreenTick;

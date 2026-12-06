import Image from 'next/image';
import loader from '@/assets/loader.gif';

export default function LoadingPage() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Image
        src={loader}
        alt="Loading..."
        width={loader.width}
        height={loader.height}
        style={{
          width: '150px',
          height: 'auto',
        }}
        priority
      />
    </div>
  );
}

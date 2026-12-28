import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 256, height: 256 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '256px',
          height: '256px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '128px',
          overflow: 'hidden',
          background: 'transparent',
        }}
      >
        <img
          alt="Harsh Kumar"
          src="https://static.moxtcontent.com/public/resource/ai/gen/77c93b90-258c-4d44-a251-10b121f882e6.jpeg"
          width={256}
          height={256}
          style={{
            borderRadius: '128px',
          }}
        />
      </div>
    ),
    { ...size }
  );
}

// Shared artwork for the generated Open Graph and Twitter cards (1200x630).
// Satori only supports a subset of CSS: flexbox, absolute positioning and
// basic typography. Keep grid and exotic gradients out of this file.
export function ogImage() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#0b0d12',
        padding: '64px 72px',
        color: '#ffffff',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-160px',
          right: '-120px',
          width: '480px',
          height: '480px',
          borderRadius: '240px',
          backgroundColor: 'rgba(52, 211, 153, 0.16)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-200px',
          left: '-120px',
          width: '420px',
          height: '420px',
          borderRadius: '210px',
          backgroundColor: 'rgba(16, 185, 129, 0.10)',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '5px',
            backgroundColor: '#34d399',
            marginRight: '12px',
          }}
        />
        <div
          style={{
            fontSize: '17px',
            letterSpacing: '4px',
            color: '#34d399',
          }}
        >
          AVAILABLE FOR NEW PROJECTS
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: '60px',
            lineHeight: 1.1,
            letterSpacing: '-2px',
            maxWidth: '1000px',
          }}
        >
          {'Freelance React developer for high-converting websites & web apps.'}
        </div>
        <div style={{ marginTop: '26px', fontSize: '23px', color: '#a3aab8' }}>
          {'Shopify stores · API integration · MVP development · Core Web Vitals'}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '21px', color: '#34d399', letterSpacing: '1px' }}>
          natesh.online
        </div>
        <div style={{ fontSize: '21px', color: '#8b93a3' }}>
          {'Natesh L · Full-stack developer & SEO consultant'}
        </div>
      </div>
    </div>
  );
}

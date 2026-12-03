import React, { useState } from 'react';

export const Mod01_StudentWorkspace: React.FC = () => {
  // State stores the page that should be shown.
  const [page, setPage] = useState<'/' | '/movies' | '/snacks' | '*'>('/');

  const movies = [
    { name: 'Midnight Horizon', genre: 'Sci-Fi', time: '2h 18m', rating: '9.2', icon: '◉', color: '#2563eb' },
    { name: 'Velvet Kingdom', genre: 'Drama', time: '1h 56m', rating: '8.7', icon: '♛', color: '#9333ea' },
    { name: 'Neon Pursuit', genre: 'Action', time: '2h 05m', rating: '8.9', icon: '⚡', color: '#dc2626' }
  ];

  const snacks = [
    { name: 'Popcorn', price: '₹150', icon: '🍿' },
    { name: 'Cold Drink', price: '₹80', icon: '🥤' }
  ];

  const pageStyle: React.CSSProperties = {
    minHeight: '420px',
    padding: '32px',
    backgroundColor: '#090e1a',
    color: '#ffffff'
  };

  const blueButton: React.CSSProperties = {
    padding: '11px 16px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: 800,
    cursor: 'pointer'
  };

  let pageContent;

  // Simple conditional rendering chooses only one page.
  if (page === '/') {
    pageContent = (
      <section style={{
        minHeight: '430px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        alignItems: 'center',
        gap: '30px',
        padding: '40px',
        background: 'linear-gradient(135deg, #0f172a, #020617)'
      }}>
        <div>
          <p style={{ color: '#60a5fa', fontWeight: 800, letterSpacing: '2px' }}>NOW SCREENING</p>
          <h1 style={{ maxWidth: '550px', margin: '10px 0', fontSize: 'clamp(36px, 6vw, 60px)', lineHeight: 1.05 }}>
            YOUR NEXT MOVIE EXPERIENCE STARTS HERE.
          </h1>
          <p style={{ maxWidth: '500px', marginBottom: '24px', color: '#b9c2d0', lineHeight: 1.7 }}>
            Discover exciting movies, comfortable seats, and snacks for the perfect show.
          </p>
          <button type="button" onClick={() => setPage('/movies')} style={blueButton}>
            ▶ Explore Movies
          </button>
          {' '}
          <button
            type="button"
            onClick={() => setPage('/snacks')}
            style={{ ...blueButton, backgroundColor: '#0f172a', border: '1px solid #475569' }}
          >
            🍿 Explore Snacks
          </button>
        </div>

        <div style={{
          minHeight: '300px',
          display: 'grid',
          placeItems: 'center',
          border: '1px solid #334155',
          borderRadius: '16px',
          background: 'linear-gradient(145deg, #1d4ed8, #0f172a 65%, #06b6d4)',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '80px' }}>◉</div>
            <strong>MIDNIGHT HORIZON</strong>
          </div>
        </div>

        <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: '20px', color: '#cbd5e1' }}>
          <span>🎬 Premium Screens</span>
          <span>🔊 Immersive Sound</span>
          <span>🛋️ Comfortable Seating</span>
        </div>
      </section>
    );

  } else if (page === '/movies') {
    pageContent = (
      <section style={pageStyle}>
        <p style={{ color: '#60a5fa', fontWeight: 800, marginBottom: '4px' }}>CINEVERSE</p>
        <h2 style={{ margin: '4px 0' }}>Now Showing</h2>
        <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Discover your next favourite movie.</p>

        {/* map() creates one card for every item in the movies array. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
          {movies.map((movie) => (
            <article key={movie.name} style={{
              overflow: 'hidden',
              border: '1px solid #1e293b',
              borderRadius: '14px',
              backgroundColor: '#111827'
            }}>
              <div style={{
                height: '230px',
                display: 'grid',
                placeItems: 'center',
                background: `linear-gradient(145deg, ${movie.color}, #0f172a)`,
                textAlign: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '70px' }}>{movie.icon}</div>
                  <strong>{movie.name}</strong>
                </div>
              </div>

              <div style={{ padding: '16px' }}>
                <h3 style={{ margin: '0 0 6px' }}>{movie.name}</h3>
                <p style={{ color: '#94a3b8', fontSize: '13px' }}>
                  {movie.genre} • {movie.time} • ⭐ {movie.rating}
                </p>
                <button type="button" style={{ ...blueButton, width: '100%' }}>
                  Book Tickets
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    );

  } else if (page === '/snacks') {
    pageContent = (
      <section style={{ ...pageStyle, minHeight: '520px' }}>
        <p style={{ color: '#fbbf24', fontWeight: 800, marginBottom: '4px' }}>CINEMA SNACKS</p>
        <h2 style={{ margin: '4px 0' }}>The Perfect Movie Companion</h2>
        <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Choose a snack for your next show.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
          {snacks.map((snack) => (
            <article key={snack.name} style={{
              overflow: 'hidden',
              border: '1px solid #263247',
              borderRadius: '14px',
              backgroundColor: '#111827'
            }}>
              <div style={{
                height: '180px',
                display: 'grid',
                placeItems: 'center',
                background: snack.name === 'Popcorn'
                  ? 'linear-gradient(145deg, #78350f, #d97706)'
                  : 'linear-gradient(145deg, #164e63, #0891b2)'
              }}>
                <span style={{ fontSize: '80px' }}>{snack.icon}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px' }}>
                <div>
                  <h3 style={{ margin: '0 0 4px' }}>{snack.name}</h3>
                  <strong style={{ color: '#60a5fa' }}>{snack.price}</strong>
                </div>
                <button type="button" style={blueButton}>Add to Order</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    );

  } else {
    pageContent = (
      <section style={{
        minHeight: '520px',
        display: 'grid',
        placeItems: 'center',
        padding: '40px 20px',
        backgroundColor: '#090e1a',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ color: '#2563eb', fontSize: 'clamp(100px, 18vw, 170px)', fontWeight: 900 }}>404</div>
          <h2>Oops! Page Not Found</h2>
          <p style={{ maxWidth: '430px', color: '#94a3b8', marginBottom: '24px' }}>
            This page is not in the cinema. Return to the CINEVERSE home page.
          </p>
          <button type="button" onClick={() => setPage('/')} style={blueButton}>
            ← Return to Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <div style={{
      maxWidth: '1180px',
      margin: '24px auto',
      overflow: 'hidden',
      border: '1px solid #1e293b',
      borderRadius: '16px',
      backgroundColor: '#090e1a'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '12px 18px',
        backgroundColor: '#020617',
        borderBottom: '1px solid #1e293b'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', fontWeight: 900 }}>
          <span style={{ padding: '8px 11px', borderRadius: '8px', backgroundColor: '#2563eb' }}>C</span>
          CINEVERSE
        </div>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {[
            ['/', '🏠 Home'],
            ['/movies', '🎬 Movies'],
            ['/snacks', '🍿 Snacks'],
            ['*', '❌ Wrong Page']
          ].map((item) => (
            <button
              key={item[0]}
              type="button"
              onClick={() => setPage(item[0] as '/' | '/movies' | '/snacks' | '*')}
              style={{
                padding: '9px 12px',
                border: '1px solid transparent',
                borderRadius: '8px',
                backgroundColor: page === item[0] ? '#2563eb' : 'transparent',
                color: page === item[0] ? '#ffffff' : '#94a3b8',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {item[1]}
            </button>
          ))}
        </nav>
      </header>

      {/* Browser-style address bar. */}
      <div style={{ padding: '9px 18px', backgroundColor: '#111827', borderBottom: '1px solid #1e293b' }}>
        <div style={{
          maxWidth: '520px',
          padding: '8px 12px',
          border: '1px solid #334155',
          borderRadius: '999px',
          backgroundColor: '#0f172a',
          color: '#cbd5e1',
          fontFamily: 'Consolas, monospace',
          fontSize: '12px'
        }}>
          <span style={{ color: '#22c55e', marginRight: '8px' }}>●</span>
          cinema.app{page}
        </div>
      </div>

      <main>{pageContent}</main>
    </div>
  );
};
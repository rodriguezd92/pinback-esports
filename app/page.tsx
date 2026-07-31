const players = [
  {
    role: "TOP",
    name: "Harlocke1",
    tag: "#LAN",
    champions: ["Vladimir", "Lee Sin", "Swain", "Ornn", "Udyr", "Yone"],
    signatureChampion: "Vladimir",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vladimir_0.jpg",
    number: "01",
  },
  {
    role: "JUNGLE",
    name: "The Silent Øne",
    tag: "#DPS",
    champions: ["Master Yi", "Bel'Veth", "Briar"],
    signatureChampion: "Master Yi",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/MasterYi_0.jpg",
    number: "02",
  },
  {
    role: "MID",
    name: "Underdog 赤",
    tag: "#Moon",
    champions: ["Kassadin", "Zed", "Ahri", "Sylas"],
    signatureChampion: "Kassadin",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kassadin_0.jpg",
    number: "03",
  },
  {
    role: "ADC",
    name: "Crost07",
    tag: "#LAN",
    champions: ["Kai'Sa", "Zeri", "Ezreal", "Caitlyn", "Jinx", "Lucian", "Smolder"],
    signatureChampion: "Kai'Sa",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kaisa_0.jpg",
    number: "04",
  },
  {
    role: "SUPPORT",
    name: "kirndol",
    tag: "#LAN",
    champions: ["Pantheon", "Malzahar", "Braum", "Malphite", "Amumu", "Sion", "Milio", "Lulu", "Thresh"],
    signatureChampion: "Pantheon",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pantheon_0.jpg",
    number: "05",
  },
  {
    role: "JUNGLE",
    rosterLabel: "JUNGLE · SUPLENTE",
    name: "lil father",
    tag: "#capi",
    champions: ["Qiyana", "Talon", "Sylas", "Ekko", "Master Yi"],
    signatureChampion: "Qiyana",
    signatureImage:
      "https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Qiyana_0.jpg",
    number: "06",
    substitute: true,
  },
];

const nav = [
  ["Inicio", "#inicio"],
  ["Equipo", "#equipo"],
  ["Champions", "#champions"],
  ["Partidas", "#partidas"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Pinback, inicio">
          PIN<span>BACK</span>
        </a>
        <nav aria-label="Navegación principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#equipo">ROSTER <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><i /> PINBACK · LEAGUE OF LEGENDS</div>
          <h1><span>JUGAMOS PARA</span> DOMINAR</h1>
          <p>Cinco jugadores. Una sola llamada. Un equipo construido para competir sin retroceder.</p>
          <a className="primary-btn" href="#equipo">
            CONOCE AL EQUIPO <b>→</b>
          </a>
        </div>
        <div className="role-rail" aria-label="Los cinco roles de Pinback">
          {players.filter((player) => !player.substitute).map((player) => (
            <a href={`#player-${player.number}`} key={player.role}>
              <span>{player.number}</span>
              <strong>{player.role}</strong>
              <small>{player.name}</small>
            </a>
          ))}
        </div>
        <a className="scroll-cue" href="#equipo" aria-label="Bajar al equipo">⌄</a>
      </section>

      <section className="team section" id="equipo">
        <div className="section-kicker">ROSTER DEL EQUIPO</div>
        <div className="section-heading">
          <h2>CINCO ROLES.<br /><em>UNA IDENTIDAD.</em></h2>
          <p>Conoce a los jugadores detrás de Pinback y los campeones que definen su estilo dentro de la Grieta.</p>
        </div>
        <div className="player-grid">
          {players.map((player) => (
            <article className="player-card" id={`player-${player.number}`} key={player.name}>
              <div className="card-top">
                <span>{player.number}</span>
                <b>{player.rosterLabel ?? player.role}</b>
              </div>
              <div className="player-mark">
                <span aria-hidden="true">{player.role.slice(0, 1)}</span>
                <img
                  src={player.signatureImage}
                  alt={`${player.signatureChampion}, campeón principal de ${player.name}`}
                />
                <small>{player.signatureChampion}</small>
              </div>
              <h3>{player.name}</h3>
              <p>{player.tag}</p>
              <a href={`#champ-${player.number}`}>VER CHAMPION POOL <span>→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="champions section" id="champions">
        <div className="section-kicker">ARSENAL DEL EQUIPO</div>
        <div className="section-heading">
          <h2>NUESTROS <em>CHAMPIONS</em></h2>
          <p>Selecciones distintivas, flexibilidad estratégica y comodidad mecánica en cada línea.</p>
        </div>
        <div className="champion-list">
          {players.map((player) => (
            <article id={`champ-${player.number}`} key={player.name}>
              <div className="champ-player">
                <span>{player.number}</span>
                <div><small>{player.rosterLabel ?? player.role}</small><h3>{player.name}</h3></div>
              </div>
              <div className="pills">
                {player.champions.map((champion, index) => (
                  <span className={index === 0 ? "signature" : ""} key={champion}>{champion}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="matches section" id="partidas">
        <div>
          <div className="section-kicker">COMPETENCIA</div>
          <h2>LA PRÓXIMA<br /><em>BATALLA</em></h2>
        </div>
        <div className="match-card">
          <div className="status"><i /> CALENDARIO POR CONFIRMAR</div>
          <div className="versus">
            <strong>PINBACK</strong>
            <span>VS</span>
            <strong>?</strong>
          </div>
          <p>La próxima partida será anunciada aquí.</p>
        </div>
      </section>

      <footer>
        <a className="wordmark" href="#inicio">PIN<span>BACK</span></a>
        <p>League of Legends Team · LAN</p>
        <a href="#inicio">VOLVER ARRIBA ↑</a>
      </footer>
    </main>
  );
}

function Pyramid_shape() {
  return (
    <svg
      viewBox="0 0 900 420"
      preserveAspectRatio="xMidYMid meet"
      className="AR-PyramidSvg"
      role="img"
      aria-label="Piramide dei Tre Ordini dell'Antico Regime"
    >
      {/* 1° Ordine: Clero */}
      <g
        className="pyramid-tier"
        data-tier="clero"
        tabIndex={0}
        role="button"
        aria-label="Primo Ordine: Clero"
      >
        <polygon
          points="450,12 310,132 590,132"
          fill="#7A2E3A"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <text
          x="450"
          y="86"
          textAnchor="middle"
          fill="#E2BE73"
          fontFamily="Source Serif 4, Georgia, serif"
          fontSize="20"
          fontWeight="700"
        >
          1° CLERO
        </text>
        <text
          x="450"
          y="112"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="13.5"
        >
          ~0,5% • Foro riservato
        </text>
      </g>

      {/* 2° Ordine: Nobiltà */}
      <g
        className="pyramid-tier"
        data-tier="nobilta"
        tabIndex={0}
        role="button"
        aria-label="Secondo Ordine: Nobiltà"
      >
        <polygon
          points="300,140 600,140 735,262 165,262"
          fill="#1E3246"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <text
          x="450"
          y="186"
          textAnchor="middle"
          fill="#E2BE73"
          fontFamily="Source Serif 4, Georgia, serif"
          fontSize="21"
          fontWeight="700"
        >
          2° NOBILTÀ (~1,5%)
        </text>
        <text
          x="450"
          y="214"
          textAnchor="middle"
          fill="#F6F7F9"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="14.5"
        >
          Giudizio tra pari • Esenzione tortura
          <tspan x="450" dy="20">
            Decapitazione («morte onorevole»)
          </tspan>
        </text>
      </g>

      {/* 3° Ordine: Terzo Stato */}
      <g
        className="pyramid-tier"
        data-tier="terzostato"
        tabIndex={0}
        role="button"
        aria-label="Terzo Ordine: Terzo Stato"
      >
        <polygon
          points="155,270 745,270 885,408 15,408"
          fill="#E2BE73"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <text
          x="450"
          y="324"
          textAnchor="middle"
          fill="#1E3246"
          fontFamily="Source Serif 4, Georgia, serif"
          fontSize="23"
          fontWeight="700"
        >
          3° TERZO STATO (~98% popolazione)
        </text>
        <text
          x="450"
          y="356"
          textAnchor="middle"
          fill="#1E293B"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="15.5"
          fontWeight="600"
        >
          Tribunali ordinari • Tortura istruttoria • Galera e pene infamanti
        </text>
      </g>
    </svg>
  );
}

export default Pyramid_shape;
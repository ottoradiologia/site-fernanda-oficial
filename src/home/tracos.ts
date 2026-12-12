// Traços da página: o "K" do logo em linha, desenhos soltos e a linha que costura as fases.

// Vetorizado por cima do logo (public/images/hero/logo-k.webp), viewBox 272 × 300, traço 8
export const K = [
  'M46 145C47.7 145.5 52.3 147.3 56 148C59.7 148.7 63.7 149.2 68 149C72.3 148.8 77.0 148.2 82 147C87.0 145.8 92.7 143.7 98 141.5C103.3 139.3 108.7 136.9 114 134C119.3 131.1 124.7 128.0 130 124C135.3 120.0 141.0 115.0 146 110C151.0 105.0 155.8 99.7 160 94C164.2 88.3 168.0 82.3 171 76C174.0 69.7 176.8 62.3 178 56C179.2 49.7 179.7 43.8 178.5 38C177.3 32.2 174.6 25.3 171 21.5C167.4 17.7 161.7 15.2 157 15C152.3 14.8 147.0 16.5 143 20C139.0 23.5 136.2 29.0 133 36C129.8 43.0 126.7 52.7 124 62C121.3 71.3 118.9 81.7 117 92C115.1 102.3 113.6 113.0 112.5 124C111.4 135.0 110.8 147.0 110.3 158C109.8 169.0 110.1 179.7 109.8 190C109.5 200.3 109.5 210.7 108.5 220C107.5 229.3 106.2 237.8 104 246C101.8 254.2 99.2 262.8 95 269C90.8 275.2 84.8 280.8 79 283C73.2 285.2 66.8 283.8 60 282C53.2 280.2 45.5 276.5 38 272C30.5 267.5 18.8 257.8 15 255',
  'M199.5 110C197.6 111.2 191.6 113.5 188 117C184.4 120.5 182.2 124.8 178 131C173.8 137.2 168.0 147.5 163 154C158.0 160.5 153.5 165.0 148 170C142.5 175.0 136.3 179.5 130 184C123.7 188.5 116.0 193.7 110 197C104.0 200.3 99.0 202.3 94 204C89.0 205.7 83.8 207.6 80 207C76.2 206.4 72.0 203.8 71 200.5C70.0 197.2 71.5 190.2 74 187C76.5 183.8 82.0 181.2 86 181C90.0 180.8 94.0 183.3 98 186C102.0 188.7 106.7 192.7 110 197C113.3 201.3 114.0 205.8 118 212C122.0 218.2 128.3 227.7 134 234C139.7 240.3 145.5 246.3 152 250C158.5 253.7 165.8 256.0 173 256C180.2 256.0 188.3 253.8 195 250C201.7 246.2 207.8 240.2 213 233C218.2 225.8 223.1 214.8 226 207C228.9 199.2 229.7 190.3 230.5 186C231.3 181.7 230.9 181.8 231 181',
  'M231 181C230.0 180.0 228.3 177.2 225 175C221.7 172.8 214.1 171.0 211 168C207.9 165.0 206.5 160.4 206.5 157C206.5 153.6 208.8 149.4 211 147.5C213.2 145.6 217.2 145.1 220 145.5C222.8 145.9 225.7 147.4 227.5 150C229.3 152.6 230.4 159.2 231 161',
  'M231 181C232.3 179.7 235.8 175.3 239 173C242.2 170.7 247.1 170.0 250 167C252.9 164.0 255.8 158.5 256.5 155C257.2 151.5 255.8 147.9 254 146C252.2 144.1 248.7 143.2 246 143.5C243.3 143.8 240.5 145.1 238 148C235.5 150.9 232.2 158.8 231 161',
];

// Desenhos soltos, viewBox 100 × 100
export const DESENHOS = {
  urso: 'M50 24c20 0 32 13 32 30S68 84 50 84 18 71 18 54 30 24 50 24ZM24 36c-12-4-11-20 2-20 6 0 10 3 11 9M76 36c12-4 11-20-2-20-6 0-10 3-11 9M38 50v1M62 50v1M44 62c3-3 9-3 12 0-1 4-3 5-6 5s-5-1-6-5M50 67v4c-3 4-7 4-9 2M50 71c3 4 7 4 9 2',
  barco: 'M10 58h80L76 82H24ZM50 58V18L27 50M50 18l23 32',
  estrela: 'M50 14l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3Z',
  nuvem: 'M28 72h44c20 0 20-28 2-29C72 22 42 18 36 40 14 36 10 72 28 72Z',
  balao: 'M50 54C30 42 22 33 22 23c0-14 20-18 28-4 8-14 28-10 28 4 0 10-8 19-28 31ZM50 54c-9 10 9 15 0 25s4 11 0 15',
} as const;

type Ponto = [number, number, boolean?]; // o terceiro valor marca uma quina

const n = (v: number) => v.toFixed(1);

// Curva suave passando por todos os pontos; devolve um trecho por intervalo
const curvas = (p: Ponto[]) => {
  const tg = (i: number): [number, number] => {
    if (p[i][2] || i === 0 || i === p.length - 1) return [0, 0];
    return [(p[i + 1][0] - p[i - 1][0]) / 6, (p[i + 1][1] - p[i - 1][1]) / 6];
  };
  return p.slice(1).map((b, i) => {
    const a = p[i], t = tg(i), u = tg(i + 1);
    return `C${n(a[0] + t[0])} ${n(a[1] + t[1])} ${n(b[0] - u[0])} ${n(b[1] - u[1])} ${n(b[0])} ${n(b[1])}`;
  });
};

const arco = (cx: number, cy: number, r: number, de: number, ate: number, passo = 22): Ponto[] => {
  const q = Math.max(2, Math.round(Math.abs(ate - de) / passo)), o: Ponto[] = [];
  for (let i = 0; i <= q; i++) {
    const a = ((de + ((ate - de) * i) / q) * Math.PI) / 180;
    o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return o;
};

// Coração do logo, saindo e voltando à ponta de baixo
const CORACAO: Ponto[] = [[0, 0, true], [-6, -6], [-20, -13], [-24.5, -24], [-20, -33.5], [-11, -35.5], [-3.5, -31], [0, -20, true], [7, -33], [15, -37.5], [23, -35], [25.5, -26], [19, -14], [8, -8], [0, 0, true]];

/** Uma linha só atravessando os quatro quadros (L × A em px): abraço, lua, coração e sopro. Devolve o "d" de cada quadro. */
export const linhaDasFases = (L: number, A: number, cel: boolean): string[] => {
  const b = A * (cel ? 0.9 : 0.87);
  const t: Ponto[] = [];
  const corte: number[] = [];
  const quadro = (i: number, pts: Ponto[]) => {
    for (const [x, y, q] of pts) t.push([x + i * L, y, q]);
    corte.push(t.length - 1);
  };
  t.push([-30, b]);
  // 1. Abraço: uma volta inteira em torno da barriga
  const r = cel ? Math.min(L * 0.42, A * 0.26) : A * 0.35;
  quadro(0, [...arco(L * (cel ? 0.5 : 0.71), A * (cel ? 0.67 : 0.53), r, 125, -262), [L, b]]);
  // 2. Lua sobre o bebê
  const m = A * (cel ? 0.062 : 0.115), mx = L * (cel ? 0.83 : 0.88), my = A * (cel ? 0.48 : 0.25);
  const topo: Ponto = [mx + m * Math.cos(-1.95), my + m * Math.sin(-1.95), true];
  const pe: Ponto = [topo[0], 2 * my - topo[1], true];
  // a lua fica apoiada na linha: entra e sai pela ponta de baixo
  const lua: Ponto[] = [pe, ...arco(mx, my, m, 95, -95), topo, [mx + m * 0.08, my - m * 0.58], [mx + m * 0.26, my], [mx + m * 0.08, my + m * 0.58], pe];
  const b2 = A * (cel ? 0.53 : 0.3);
  quadro(1, cel
    ? [[L * 0.1, A * 0.78], [L * 0.09, A * 0.56], [L * 0.28, A * 0.47], [L * 0.58, my + m * 1.15], ...lua, [mx + m * 0.9, my + m * 1.25], [L, b2]]
    : [[L * 0.3, A * 0.9], [L * 0.47, A * 0.7], [L * 0.53, A * 0.38], [L * 0.63, A * 0.22], [L * 0.76, A * 0.3], ...lua, [mx + m * 0.8, my + m * 1.15], [L, b2]]);
  // 3. Batimento que vira o coração do logo
  const e = (A * (cel ? 0.1 : 0.17)) / 37, hx = L * (cel ? 0.56 : 0.69), hy = A * (cel ? 0.535 : 0.27);
  quadro(2, [
    [L * (cel ? 0.1 : 0.2), hy - e * 3], [hx - e * 92, hy], [hx - e * 78, hy, true], [hx - e * 71, hy - e * 22, true], [hx - e * 60, hy + e * 12, true], [hx - e * 53, hy, true], [hx - e * 24, hy + e * 3],
    ...CORACAO.map(([x, y, q]): Ponto => [hx + x * e, hy + y * e, q]),
    [hx + e * 30, hy + e * 4], [L * 0.93, A * (cel ? 0.66 : 0.5)], [L, b],
  ]);
  // 4. Sopro: três voltas que saem do espaçador
  const sx = L * (cel ? 0.78 : 0.83), sy = A * (cel ? 0.655 : 0.4), g = A * (cel ? 0.035 : 0.055), sopro: Ponto[] = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 6, f = 1 - i / 60;
    sopro.push([sx + (a * g) / 3.1 - g * f * Math.sin(a), sy - g * f * (1 - Math.cos(a))]);
  }
  quadro(3, [[L * (cel ? 0.12 : 0.3), A * (cel ? 0.86 : 0.9)], [L * (cel ? 0.22 : 0.5), sy + A * 0.12], [L * 0.6, sy + A * 0.02], ...sopro, [L * 1.08, sy - A * 0.03]]);

  const c = curvas(t);
  let ini = 0;
  return corte.map((fim, i) => {
    const x0 = i * L;
    const d = `M${n(t[ini][0])} ${n(t[ini][1])}` + c.slice(ini, fim).join('');
    ini = fim;
    // cada quadro tem o próprio desenho, com x a partir da própria borda
    return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(+x - x0)} ${y}`);
  });
};

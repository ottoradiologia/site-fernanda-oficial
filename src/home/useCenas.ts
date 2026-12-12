import { RefObject, useEffect } from 'react';
import { linhaDasFases } from './tracos';

const prende = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (v: number, a: number, b: number) => {
  const t = prende((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Move as cenas da home conforme a rolagem. Só altera transform, opacity e o traço dos desenhos.
 * Sem JavaScript, com "reduzir movimento" ou em tela muito baixa, a página fica empilhada e completa.
 */
export const useCenas = (raiz: RefObject<HTMLElement>, idioma: string) => {
  useEffect(() => {
    const r = raiz.current;
    if (!r) return;
    const um = <T extends Element>(s: string) => r.querySelector(s) as T;
    const todos = <T extends Element>(s: string) => Array.from(r.querySelectorAll(s)) as T[];

    const menos = matchMedia('(prefers-reduced-motion: reduce)');
    const trilho = um<HTMLElement>('.h-trilho'), palco = um<HTMLElement>('.h-palco'), mundo = um<HTMLElement>('.h-mundo');
    const quadros = todos<HTMLElement>('.h-quadro').map((e) => ({
      foto: e.querySelector('.h-foto') as HTMLElement,
      texto: e.querySelector('.h-fala') as HTMLElement,
      soltos: Array.from(e.querySelectorAll('.h-solto')) as HTMLElement[],
      svg: e.querySelector('.h-linha') as SVGSVGElement,
      linha: e.querySelector('.h-linha path') as SVGPathElement,
    }));
    const chips = todos<HTMLButtonElement>('.h-chips button');
    const tracos = todos<SVGElement>('[data-traco]').map((e) => ({ e, p: 0, c: Array.from(e.querySelectorAll<SVGPathElement>('[data-risca]')), marcas: Array.from(e.parentElement!.querySelectorAll<HTMLElement>('[data-marca]')) }));
    const fundos = todos<HTMLElement>('[data-prof]').map((e) => ({ e, pai: e.parentElement as HTMLElement, d: Number(e.dataset.prof) }));

    let L = 0, A = 0, H = 0, topo = 0, pista = false, quadro = 0, antes = 0, u = -1, atual = -1, primeira = true;
    const visiveis = new Set<Element>();

    const risca = (p: SVGPathElement, v: number) => {
      p.style.strokeDashoffset = String(1 - v);
      p.style.opacity = v < 0.004 ? '0' : '1'; // sem isto a ponta redonda vira um pingo
    };

    const mede = () => {
      const l = document.documentElement.clientWidth, h = innerHeight;
      // a barra de endereço do celular muda a altura o tempo todo: ignora
      if (l === L && Math.abs(h - H) < 130 && !primeira) return;
      L = l; H = h;
      topo = document.querySelector('header')?.offsetHeight ?? 0;
      r.style.setProperty('--topo', `${topo}px`);
      pista = !menos.matches && h - topo >= 500;
      r.classList.toggle('h-pista', pista);
      r.classList.toggle('h-vivo', !menos.matches);
      A = pista ? palco.clientHeight : 0;
      if (pista) {
        linhaDasFases(L, A, !matchMedia('(min-width: 760px) and (min-aspect-ratio: 1/1)').matches).forEach((d, i) => {
          quadros[i].svg.setAttribute('viewBox', `0 0 ${L} ${A}`);
          quadros[i].linha.setAttribute('d', d);
        });
      } else {
        mundo.style.transform = '';
        for (const q of quadros) {
          for (const e of [q.foto, q.texto, ...q.soltos]) { e.style.transform = ''; e.style.opacity = ''; }
        }
      }
      if (menos.matches) {
        for (const t of tracos) { t.c.forEach((c) => { c.style.strokeDashoffset = ''; c.style.opacity = ''; }); t.marcas.forEach((m) => m.classList.add('h-on')); }
        for (const f of fundos) f.e.style.transform = '';
      }
      liga();
    };

    const alvo = () => {
      const b = trilho.getBoundingClientRect();
      if (b.top > topo) return prende((H - b.top) / (H - topo)) - 1;
      return prende((topo - b.top) / (b.height - A)) * (quadros.length - 1);
    };

    const pinta = (ms: number) => {
      quadro = 0;
      const dt = prende((ms - antes) / 1000, 0.001, 0.1), k = primeira ? 1 : 1 - Math.exp(-dt * 9);
      antes = ms; primeira = false;
      let mexe = false;

      if (pista && visiveis.has(trilho)) {
        const a = alvo();
        u += (a - u) * k;
        if (Math.abs(a - u) > 0.0008) mexe = true; else u = a;
        // descansa em cada fase antes de seguir para a próxima
        const base = Math.floor(Math.max(0, u)), x = u < 0 ? 0 : base + suave(u - base, 0.2, 0.8);
        mundo.style.transform = `translate3d(${-x * L}px,0,0)`;
        quadros.forEach((q, i) => {
          const d = i - x;
          if (Math.abs(d) < 1.2) {
            q.foto.style.transform = `translate3d(${d * L * 0.28}px,0,0)`;
            q.texto.style.transform = `translate3d(${d * L * 0.08}px,0,0)`;
            q.texto.style.opacity = String(1 - suave(Math.abs(d), 0.3, 0.8));
            q.soltos.forEach((s, j) => { s.style.transform = `translate3d(${d * L * (0.5 + j * 0.25)}px,${Math.sin(ms / 900 + i + j * 2) * 6}px,0)`; });
            const chega = i === 0 ? suave(u, -0.75, 0) : prende((x - (i - 0.8)) / 0.8);
            risca(q.linha, chega);
          }
        });
        const agora = Math.round(x);
        if (agora !== atual) {
          atual = agora;
          chips.forEach((c, i) => (i === agora ? c.setAttribute('aria-current', 'step') : c.removeAttribute('aria-current')));
        }
        mexe = true; // os desenhos soltos flutuam enquanto a cena está na tela
      }

      for (const t of tracos) {
        if (!visiveis.has(t.e)) continue;
        const b = t.e.getBoundingClientRect(), a = prende((H * 0.92 - b.top) / (Math.min(b.height, H) * 0.75 + H * 0.2));
        t.p += (a - t.p) * k;
        if (Math.abs(a - t.p) > 0.001) mexe = true; else t.p = a;
        const q = t.c.length;
        t.c.forEach((c, i) => risca(c, prende(t.p * q - i)));
        t.marcas.forEach((m, i) => m.classList.toggle('h-on', t.p >= (i + 0.35) / t.marcas.length));
      }

      for (const f of fundos) {
        if (!visiveis.has(f.pai)) continue;
        const b = f.pai.getBoundingClientRect();
        f.e.style.transform = `translate3d(0,${((b.top + b.height / 2 - H / 2) * -f.d).toFixed(1)}px,0)`;
      }
      if (mexe) liga();
    };
    const liga = () => { if (!quadro && !menos.matches && !document.hidden) quadro = requestAnimationFrame(pinta); };

    const vigia = new IntersectionObserver((l) => {
      for (const e of l) if (e.isIntersecting) visiveis.add(e.target); else visiveis.delete(e.target);
      liga();
    }, { rootMargin: '10%' });
    vigia.observe(trilho);
    tracos.forEach((t) => vigia.observe(t.e));
    new Set(fundos.map((f) => f.pai)).forEach((e) => vigia.observe(e));

    const vai = (i: number) => {
      if (!pista) { quadros[i].texto.scrollIntoView({ block: 'center' }); return; }
      const y = trilho.getBoundingClientRect().top + scrollY - topo;
      scrollTo({ top: y + (i * (trilho.offsetHeight - A)) / (quadros.length - 1), behavior: 'smooth' });
    };

    const passa = um<HTMLButtonElement>('.h-passa');
    let destino = 0, pedido = -1e4;
    const noFim = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const aoRolar = () => {
      const fim = noFim();
      passa.classList.toggle('h-fim', fim);
      passa.setAttribute('aria-label', (fim ? passa.dataset.inicio : passa.dataset.proxima) ?? '');
    };
    const aoPassar = () => {
      const modo: ScrollBehavior = menos.matches ? 'auto' : 'smooth';
      if (noFim()) { pedido = -1e4; scrollTo({ top: 0, behavior: modo }); return; }
      // clique seguido conta a partir de onde a rolagem anterior vai parar
      const y = performance.now() - pedido < 700 ? Math.max(destino, scrollY) : scrollY;
      const de = (e: Element) => e.getBoundingClientRect().top + scrollY - topo;
      const fases = quadros.map((_, i) => (pista ? de(trilho) + (i * (trilho.offsetHeight - A)) / (quadros.length - 1) : de(quadros[i].foto.parentElement!)));
      const secoes = [...todos('.h-mil, .h-sobre, .h-casas, .h-falas, .h-visita'), ...Array.from(document.querySelectorAll('footer'))].map(de);
      const prox = [...fases, ...secoes].find((p) => p > y + 12) ?? Infinity;
      const entreFases = pista && y >= fases[0] - 12 && prox <= secoes[0];
      const cabe = innerHeight - topo;
      // parte bem mais alta que a tela: desce quase uma tela, para não pular conteúdo
      destino = entreFases || prox - y <= cabe * 1.2 ? prox : y + cabe * 0.85;
      destino = Math.min(destino, document.documentElement.scrollHeight - innerHeight);
      pedido = performance.now();
      scrollTo({ top: destino, behavior: modo });
    };
    passa.hidden = false;
    passa.addEventListener('click', aoPassar);
    addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    const aoTocar = chips.map((c, i) => { const f = () => vai(i); c.addEventListener('click', f); return () => c.removeEventListener('click', f); });
    // teclado: ao focar um link fora da tela, leva a cena até ele
    const aoFocar = (ev: FocusEvent) => {
      const i = quadros.findIndex((q) => q.texto.contains(ev.target as Node));
      palco.scrollLeft = 0;
      if (i >= 0 && pista && i !== atual) vai(i);
    };
    palco.addEventListener('focusin', aoFocar);

    const aoMudar = () => { primeira = true; mede(); };
    mede();
    addEventListener('scroll', liga, { passive: true });
    addEventListener('resize', mede);
    document.addEventListener('visibilitychange', liga);
    menos.addEventListener('change', aoMudar);
    return () => {
      cancelAnimationFrame(quadro);
      vigia.disconnect();
      aoTocar.forEach((f) => f());
      passa.removeEventListener('click', aoPassar);
      removeEventListener('scroll', aoRolar);
      palco.removeEventListener('focusin', aoFocar);
      removeEventListener('scroll', liga);
      removeEventListener('resize', mede);
      document.removeEventListener('visibilitychange', liga);
      menos.removeEventListener('change', aoMudar);
    };
  }, [raiz, idioma]);
};

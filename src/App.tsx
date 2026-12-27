import { useEffect, useState } from "react";
import {
  MessageCircle,
  ShieldCheck,
  Truck,
  QrCode,
  Trophy,
  Sparkles,
  PackageSearch,
  HandCoins,
  ChevronRight,
  Star,
  Album,
  Layers,
  Gem,
  PackageCheck,
  BadgeCheck,
  MapPin,
  X,
  Play,
} from "lucide-react";

const WA = "5516997131993";
const waLink = (text: string) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

const CTA_GERAL = waLink(
  "Fala, Véio Ranzinza! Vi o site e quero saber o que tem de figurinha rara disponível hoje. ⚽"
);

type Item = {
  img: string;
  alt: string;
  badge: string;
  badgeClass: string;
  nome: string;
  era: string;
  msg: string;
};

const DESTAQUES: Item[] = [
  {
    img: "/item-album.webp",
    alt: "Álbum de figurinhas antigo sem colar, com páginas virgens — figurinhas raras de futebol do Véio Ranzinza",
    badge: "PEÇA ÚNICA",
    badgeClass: "bg-red-600",
    nome: "Álbum Antigo Sem Colar",
    era: "Era de ouro • páginas virgens, nunca colado",
    msg: "Fala, Véio Ranzinza! Vi no site o ÁBUM ANTIGO SEM COLAR e quero mais detalhes. Ainda tá disponível?",
  },
  {
    img: "/item-pacotes.webp",
    alt: "Pacotes de figurinhas raros lacrados de fábrica, anos 80 e 90 — pacotinhos antigos de futebol",
    badge: "LACRADO",
    badgeClass: "bg-blue-600",
    nome: "Pacotes Raros Lacrados",
    era: "Anos 80/90 • lacre de fábrica, direto da época",
    msg: "Fala, Véio Ranzinza! Vi no site os PACOTES LACRADOS RAROS e quero saber quais você tem aí.",
  },
  {
    img: "/item-dourada.webp",
    alt: "Figurinha dourada rara do Fenômeno, camisa 9 — figurinha lendária de colecionador",
    badge: "LENDÁRIA",
    badgeClass: "bg-yellow-500 text-navy-950",
    nome: "Figurinha Dourada do Fenômeno",
    era: "O camisa 9 • peça de vitrine de colecionador",
    msg: "Fala, Véio Ranzinza! Vi no site a FIGURINHA DOURADA DO FENÔMENO e quero fechar negócio. Como fazemos?",
  },
  {
    img: "/slide-raras.webp",
    alt: "Figurinhas avulsas raras e lotes de figurinhas antigas de futebol para completar o álbum",
    badge: "TODA SEMANA",
    badgeClass: "bg-purple-600",
    nome: "Avulsas Raras e Lotes",
    era: "Aquela que falta pro seu álbum pode estar aqui",
    msg: "Fala, Véio Ranzinza! Tô procurando figurinhas avulsas raras. Pode me passar o que chegou de lote novo?",
  },
];

const HERO_SLIDES: { src: string; alt: string }[] = [
  {
    src: "/slide-estadio.webp",
    alt: "Estádio de futebol — figurinhas raras de futebol e colecionismo no Véio Ranzinza",
  },
  {
    src: "/slide-album.webp",
    alt: "Álbum de figurinhas antigo de Copa do Mundo, com figurinhas clássicas de futebol",
  },
  {
    src: "/slide-raras.webp",
    alt: "Figurinhas raras e antigas de futebol, avulsas e de colecionador",
  },
  {
    src: "/item-dourada.webp",
    alt: "Figurinha dourada rara de craque do futebol brasileiro, peça de colecionador",
  },
  {
    src: "/item-colecao.webp",
    alt: "Coleção de álbuns antigos de figurinhas de futebol, álbuns completos e sem colar",
  },
  {
    src: "/item-pacotes.webp",
    alt: "Pacotes de figurinhas lacrados de fábrica, direto dos anos 80 e 90",
  },
];

function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setInterval(
      () => setActive((i) => (i + 1) % HERO_SLIDES.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {HERO_SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== active}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ease-in-out ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

const TIKTOK_LIVE = "https://vt.tiktok.com/ZS9mFKuYP5Urn-UmXfL/";

function LivePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(id);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-navy-900 text-center shadow-2xl ring-2 ring-red-500/70"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Fechar"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 px-6 py-3">
          <span className="font-display inline-flex items-center gap-2 text-sm font-black tracking-[0.2em] text-white uppercase">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-white" />
            </span>
            Ao vivo agora
          </span>
        </div>
        <div className="px-6 py-7">
          <img
            src="/logo-veio.jpg"
            alt="Véio Ranzinza"
            className="mx-auto w-24 rounded-3xl border-4 border-gold-400 shadow-xl"
          />
          <h2 className="font-display mt-5 text-2xl leading-tight font-black text-white sm:text-3xl">
            O Véio Ranzinza tá <span className="text-red-500">AO VIVO</span> no
            TikTok!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Direto do Jogo das Estrelas em Monte Alto, em prol do Hospital do
            Câncer de Barretos. Entra na live, participa e acompanha tudo de
            perto!
          </p>
          <a
            href={TIKTOK_LIVE}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-red-600/30 transition hover:bg-red-500"
          >
            <Play className="h-5 w-5" />
            Assistir à live agora
          </a>
          <button
            onClick={() => setOpen(false)}
            className="mt-4 text-sm font-semibold text-slate-400 underline-offset-2 transition hover:text-slate-200 hover:underline"
          >
            Agora não, quero ver o site
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="font-display text-xs font-extrabold tracking-[0.25em] text-gold-400 uppercase">
        {kicker}
      </span>
      <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-base text-slate-300">{sub}</p>}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <LivePopup />
      {/* ===== Header fixo ===== */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-navy-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <a href="#topo" className="flex items-center gap-2.5">
            <img
              src="/logo-veio.jpg"
              alt="Véio Ranzinza"
              className="h-10 w-10 rounded-full border-2 border-gold-400 object-cover"
            />
            <span className="font-display text-lg leading-none font-black tracking-tight text-white">
              VÉIO <span className="text-gold-400">RANZINZA</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-200 md:flex">
            <a href="#raridades" className="hover:text-gold-300">Raridades</a>
            <a href="#como-funciona" className="hover:text-gold-300">Como funciona</a>
            <a href="#rifas" className="hover:text-gold-300">Rifas</a>
            <a href="#compramos" className="hover:text-gold-300">Compramos</a>
            <a href="#sobre" className="hover:text-gold-300">Sobre</a>
          </nav>
          <a
            href={CTA_GERAL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-wa-500 px-4 py-2 text-sm font-bold text-navy-950 shadow-lg shadow-wa-500/25 transition hover:bg-wa-600 hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Chamar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section id="topo" className="relative overflow-hidden pt-16">
        <HeroSlideshow />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/65 to-navy-950" />
        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 text-center sm:pt-16">
          <img
            src="/logo-veio.jpg"
            alt="Véio Ranzinza — Na área!"
            className="mx-auto w-44 rounded-3xl border-4 border-gold-400 shadow-2xl shadow-black/60 sm:w-56"
          />
          <h1 className="font-display mx-auto mt-8 max-w-3xl text-4xl leading-[1.05] font-black tracking-tight text-white sm:text-6xl">
            Figurinhas raras de futebol —{" "}
            <span className="text-gold-400">do álbum clássico</span> à peça de
            colecionador
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-200 sm:text-lg">
            Álbuns antigos sem colar, pacotes lacrados da época e aquelas
            figurinhas que todo mundo procura e ninguém acha. Aqui o Véio
            Ranzinza garimpa, separa e manda pra você — com Pix e rastreio.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CTA_GERAL}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-wa-500 px-7 py-3.5 text-base font-bold text-navy-950 shadow-xl shadow-wa-500/30 transition hover:bg-wa-600 hover:text-white sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Quero ver as raridades de hoje
            </a>
            <a
              href="#raridades"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/5 px-7 py-3.5 text-base font-bold text-white backdrop-blur transition hover:border-gold-400 hover:text-gold-300 sm:w-auto"
            >
              Ver destaques
              <ChevronRight className="h-5 w-5" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold sm:text-sm">
            {[
              { icon: QrCode, label: "Pagamento no Pix" },
              { icon: Truck, label: "Envio com rastreio pra todo o Brasil" },
              { icon: ShieldCheck, label: "Peças conferidas uma a uma" },
              { icon: Gem, label: "Mais de R$ 30 mil em estoque" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-slate-100 ring-1 ring-white/15 backdrop-blur"
              >
                <Icon className="h-4 w-4 text-gold-400" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Marquee ===== */}
      <div className="overflow-hidden border-y-4 border-navy-950 bg-gold-400 py-2.5">
        <div className="animate-marquee flex w-max gap-0 whitespace-nowrap">
          {[0, 1].map((n) => (
            <span
              key={n}
              className="font-display pr-2 text-sm font-black tracking-widest text-navy-950 uppercase"
            >
              Álbuns antigos sem colar ✦ Pacotes lacrados ✦ Figurinhas lendárias
              ✦ Rifas de itens raros ✦ Compramos sua coleção ✦ Envio pra todo o
              Brasil ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ===== Destaques / Raridades ===== */}
      <section id="raridades" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:py-20">
        <SectionTitle
          kicker="Vitrine do Véio"
          title="Raridades em destaque"
          sub="Um gostinho do que passa pela mão do Véio Ranzinza. O estoque gira rápido — viu algo que te interessa, chama na hora antes que outro colecionador leve."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTAQUES.map((item) => (
            <article
              key={item.nome}
              className="shine group flex flex-col overflow-hidden rounded-3xl bg-navy-900 ring-1 ring-white/10 transition hover:ring-gold-400/60"
            >
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span
                  className={`font-display absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-black tracking-wider text-white ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg leading-snug font-extrabold text-white">
                  {item.nome}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-slate-300">{item.era}</p>
                <p className="mt-4 text-sm font-semibold tracking-wide text-slate-400">
                  Preço sob consulta
                </p>
                <a
                  href={waLink(item.msg)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-wa-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-wa-600 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Quero essa
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-slate-400">
          Vitrine de demonstração: os itens giram toda semana e peça rara não
          espera. Chama no WhatsApp pra ver fotos e vídeos do estoque real de
          hoje.
        </p>
      </section>

      {/* ===== Faixa de números ===== */}
      <section className="border-y border-white/10 bg-navy-900">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 text-center lg:grid-cols-4">
          {[
            { n: "+R$ 30 mil", d: "em estoque de colecionáveis" },
            { n: "Todo o Brasil", d: "envio com código de rastreio" },
            { n: "Pix na hora", d: "confirmou, já separa e embala" },
            { n: "Toda semana", d: "lotes novos e rifas no ar" },
          ].map((s) => (
            <div key={s.d}>
              <p className="font-display text-2xl font-black text-gold-400 sm:text-3xl">{s.n}</p>
              <p className="mt-1 text-sm text-slate-300">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Como funciona ===== */}
      <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:py-20">
        <SectionTitle
          kicker="Sem complicação"
          title="Como funciona"
          sub="Comprar figurinha rara com o Véio Ranzinza é simples igual abrir pacotinho: três passos e a peça tá a caminho da sua coleção."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: PackageSearch,
              cor: "bg-blue-600",
              titulo: "1. Escolhe e chama",
              texto:
                "Viu algo na vitrine ou tá caçando uma figurinha específica? Chama no WhatsApp que o Véio mostra foto, vídeo e o estado real da peça.",
            },
            {
              icon: QrCode,
              cor: "bg-grass-600",
              titulo: "2. Confirma no Pix",
              texto:
                "Fechou o valor, você paga no Pix e manda o comprovante. Confirmou o pagamento, sua peça é separada e embalada com todo o cuidado.",
            },
            {
              icon: Truck,
              cor: "bg-orange-500",
              titulo: "3. Recebe com rastreio",
              texto:
                "Enviamos pra qualquer canto do Brasil com código de rastreio. Você acompanha a viagem da peça até ela entrar pro seu álbum.",
            },
          ].map((p) => (
            <div
              key={p.titulo}
              className="rounded-3xl bg-navy-900 p-6 ring-1 ring-white/10"
            >
              <span className={`inline-flex rounded-2xl p-3 text-white ${p.cor}`}>
                <p.icon className="h-7 w-7" />
              </span>
              <h3 className="font-display mt-4 text-xl font-extrabold text-white">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Rifas ===== */}
      <section id="rifas" className="relative scroll-mt-24 overflow-hidden">
        <img
          src="/slide-raras.webp"
          alt="Figurinhas raras de futebol em rifa do Véio Ranzinza — itens raros de colecionador"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/95 via-purple-900/85 to-navy-950/70" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-display inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-1.5 text-xs font-black tracking-widest text-navy-950 uppercase">
              <Trophy className="h-4 w-4" /> Rifas do Véio
            </span>
            <h2 className="font-display mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Peça rara de alto valor pode sair por uma fração do preço
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Nas rifas do Véio Ranzinza, itens raros de verdade entram em jogo:
              já teve figurinha de craque lendária decidida em rifa. Você
              escolhe seus números, acompanha tudo de perto e, se a sorte
              sorrir, leva uma peça de colecionador pagando pouquinho.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-semibold text-slate-100 sm:text-base">
              {[
                "Itens raros e conferidos, com foto e vídeo reais",
                "Números limitados — rifa boa esgota rápido",
                "Sorteio acompanhado ao vivo pelos participantes",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={waLink(
                "Fala, Véio Ranzinza! Quero saber das RIFAS que tão rolando agora. Quais itens e números disponíveis?"
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-base font-bold text-navy-950 shadow-xl shadow-gold-500/25 transition hover:bg-gold-300"
            >
              <Trophy className="h-5 w-5" />
              Quero participar da próxima rifa
            </a>
          </div>
        </div>
      </section>

      {/* ===== Compramos ===== */}
      <section id="compramos" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img
            src="/item-colecao.webp"
            alt="Coleção de álbuns antigos de figurinhas de futebol — compramos sua coleção de figurinhas, álbuns completos e pacotes lacrados"
            className="w-full rounded-3xl object-cover shadow-2xl shadow-black/50 ring-1 ring-white/10"
            loading="lazy"
          />
          <div>
            <span className="font-display text-xs font-extrabold tracking-[0.25em] text-gold-400 uppercase">
              Tem figurinha parada aí?
            </span>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              O Véio também compra a sua coleção
            </h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              Álbum esquecido na gaveta, caixa de figurinhas do seu pai, lote
              herdado que você nem sabe o valor? Não deixa virar poeira: o Véio
              Ranzinza avalia com honestidade, paga no Pix e sua coleção ganha
              vida nova na mão de quem coleciona de verdade.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: Album, label: "Álbuns completos ou sem colar" },
                { icon: Layers, label: "Lotes e pacotes lacrados" },
                { icon: HandCoins, label: "Avaliação justa, Pix na hora" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="rounded-2xl bg-navy-900 p-4 text-center ring-1 ring-white/10"
                >
                  <c.icon className="mx-auto h-6 w-6 text-gold-400" />
                  <p className="mt-2 text-xs leading-snug font-semibold text-slate-200">{c.label}</p>
                </div>
              ))}
            </div>
            <a
              href={waLink(
                "Fala, Véio Ranzinza! Tenho figurinhas/álbuns pra vender e quero uma avaliação. Posso te mandar fotos?"
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-wa-500 px-7 py-3.5 text-base font-bold text-navy-950 shadow-xl shadow-wa-500/25 transition hover:bg-wa-600 hover:text-white"
            >
              <MessageCircle className="h-5 w-5" />
              Quero vender minha coleção
            </a>
          </div>
        </div>
      </section>

      {/* ===== Sobre ===== */}
      <section id="sobre" className="scroll-mt-24 border-y border-white/10 bg-navy-900">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
            <img
              src="/logo-veio.jpg"
              alt="Véio Ranzinza — Na área!"
              className="mx-auto w-52 rounded-3xl border-4 border-gold-400 shadow-2xl shadow-black/50 sm:w-64"
              loading="lazy"
            />
            <div>
              <span className="font-display text-xs font-extrabold tracking-[0.25em] text-gold-400 uppercase">
                Quem é o Véio
              </span>
              <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Ranzinza no nome, apaixonado por figurinha no coração
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                O <strong className="text-white">Véio Ranzinza</strong> é a marca
                de quem vive figurinha de futebol desde sempre. Não é só
                revenda: é linha própria, com{" "}
                <strong className="text-white">
                  contrato exclusivo com a fábrica
                </strong>
                , e distribuição oficial da marca{" "}
                <strong className="text-white">Bra</strong>. Por trás do
                balcão (e do WhatsApp) está o{" "}
                <strong className="text-white">Marcelo</strong>, garimpando
                álbum antigo, pacote lacrado e peça rara pra colecionador
                nenhum botar defeito.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  { icon: Sparkles, label: "Linha própria Véio Ranzinza" },
                  { icon: BadgeCheck, label: "Contrato exclusivo com a fábrica" },
                  { icon: Star, label: "Distribuidor da marca Bra" },
                  { icon: PackageCheck, label: "Estoque de +R$ 30 mil" },
                ].map((b) => (
                  <span
                    key={b.label}
                    className="flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-slate-100 ring-1 ring-white/15"
                  >
                    <b.icon className="h-4 w-4 text-gold-400" />
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
        <h2 className="font-display mx-auto max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
          A figurinha que falta pro seu álbum pode estar{" "}
          <span className="text-gold-400">a uma mensagem de distância</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Não fica só olhando: chama o Véio no WhatsApp, pede foto do estoque
          de hoje e garante a sua antes que outro colecionador passe na frente.
        </p>
        <a
          href={CTA_GERAL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-wa-500 px-8 py-4 text-lg font-bold text-navy-950 shadow-xl shadow-wa-500/30 transition hover:bg-wa-600 hover:text-white"
        >
          <MessageCircle className="h-6 w-6" />
          Falar com o Véio Ranzinza agora
        </a>
      </section>

      {/* ===== Rodapé ===== */}
      <footer className="border-t border-white/10 bg-navy-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center">
          <img
            src="/logo-veio.jpg"
            alt="Véio Ranzinza"
            className="h-16 w-16 rounded-full border-2 border-gold-400 object-cover"
          />
          <p className="font-display text-lg font-black text-white">
            VÉIO <span className="text-gold-400">RANZINZA</span>
            <span className="mt-1 block text-xs font-bold tracking-widest text-slate-400 uppercase">
              Figurinhas colecionáveis de futebol — na área!
            </span>
          </p>
          <a
            href={CTA_GERAL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-gold-300"
          >
            <MessageCircle className="h-4 w-4 text-wa-500" />
            WhatsApp: (16) 99713-1993
          </a>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            Enviamos para todo o Brasil • Pagamento via Pix
          </p>
          <p className="max-w-2xl text-xs text-slate-500">
            Comprar e vender figurinhas raras de futebol: álbuns antigos
            completos e sem colar, pacotes lacrados e figurinhas de Copa do
            Mundo, com envio pra todo o Brasil.
          </p>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Véio Ranzinza. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>

      {/* ===== Botão flutuante WhatsApp ===== */}
      <a
        href={CTA_GERAL}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="wa-float fixed right-4 bottom-4 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-wa-500 text-white shadow-2xl transition hover:bg-wa-600 sm:right-6 sm:bottom-6"
        style={{ height: 60, width: 60 }}
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}

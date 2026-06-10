"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

// Importações de CSS obrigatórias do Swiper
import "swiper/css";
import "swiper/css/effect-cards";

export default function AppCasal() {
  const [tempoJuntos, setTempoJuntos] = useState("");
  const [tocando, setTocando] = useState(false);
  const [montado, setMontado] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Array com os corações para o fundo (20 corações)
  const coracoes = Array.from({ length: 20 });

  // Array com o nome exato das fotos na pasta public
  const fotos = ["00.jpeg", "01.jpeg", "02.jpeg", "03.jpeg", "04.jpeg", ];

  // Lógica para evitar erros de hidratação no Next.js com as animações aleatórias
  useEffect(() => {
    setMontado(true);
  }, []);

  // Lógica do cronômetro ao vivo
  useEffect(() => {
    const dataInicio = new Date("2024-01-22T00:00:00");

    const atualizarCronometro = () => {
      const agora = new Date();
      const diferenca = agora.getTime() - dataInicio.getTime();

      const diasTotais = Math.floor(diferenca / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diferenca / 1000 / 60) % 60);
      const segundos = Math.floor((diferenca / 1000) % 60);

      const anos = Math.floor(diasTotais / 365);
      const meses = Math.floor((diasTotais % 365) / 30);
      const diasRestantes = (diasTotais % 365) % 30;

      setTempoJuntos(
        `${anos} anos, ${meses} meses, ${diasRestantes} dias, ${horas} horas, ${minutos} min e ${segundos} seg`
      );
    };

    const timer = setInterval(atualizarCronometro, 1000);
    return () => clearInterval(timer);
  }, []);

  // Lógica para o botão de mutar / desmutar a música
  const alternarMusica = () => {
    if (audioRef.current) {
      if (tocando) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setTocando(!tocando);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-950/40 via-zinc-950 to-black text-white font-sans overflow-x-hidden relative">
      
      {/* EFEITO DE CORAÇÕES FLUTUANTES NO FUNDO */}
      {montado && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {coracoes.map((_, i) => (
            <motion.div
              key={i}
              initial={{
                y: "110vh",
                x: `${Math.random() * 100}vw`,
                opacity: Math.random() * 0.5 + 0.1,
                scale: Math.random() * 1 + 0.5,
              }}
              animate={{
                y: "-10vh",
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear",
              }}
              className="absolute text-rose-600/30 text-2xl"
            >
              ❤️
            </motion.div>
          ))}
        </div>
      )}

      {/* MÚSICA DE FUNDO COM ARQUIVO iris.mp3 */}
      <audio ref={audioRef} loop src="/iris.mp3" />
      
      {/* BOTÃO FLUTUANTE PARA MUTAR / DESMUTAR */}
      <button 
        onClick={alternarMusica}
        className="fixed top-6 right-6 z-50 bg-zinc-900/80 backdrop-blur-md py-2 px-4 rounded-full shadow-lg border border-rose-900/50 text-sm font-medium transition-all hover:bg-zinc-800 flex items-center gap-2"
      >
        {tocando ? (
          <>
            <span>🔊</span>
            <span className="text-rose-200">Mutar</span>
          </>
        ) : (
          <>
            <span>🔇</span>
            <span className="text-rose-200">Tocar Música</span>
          </>
        )}
      </button>

      {/* SEÇÃO 1: CARROSSEL DE FOTOS */}
      <section className="h-screen w-full flex flex-col items-center justify-center p-4 relative z-10">
        <Swiper 
          effect={"cards"}
          grabCursor={true}
          modules={[EffectCards]}
          className="w-full max-w-xs sm:max-w-sm h-[60vh] mt-8"
        >
          {fotos.map((foto, index) => (
            <SwiperSlide 
              key={index} 
              className="relative w-full h-full rounded-2xl overflow-hidden bg-black flex items-center justify-center shadow-[0_0_40px_rgba(225,29,72,0.15)] border border-rose-900/30"
            >
              <img 
                src={`/${foto}`} 
                alt={`Rafael e Ana Clara ${index}`} 
                className="w-full h-full object-cover" 
              />
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Animação: Corações pulsantes indicando para descer */}
        <motion.div 
          animate={{ y: [0, 8, 0], opacity: [0.7, 1, 0.7] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-12 text-rose-200/80 text-sm flex flex-col items-center gap-3 font-medium tracking-widest uppercase"
        >
          <span>Deslize para baixo</span>
          <span className="text-2xl drop-shadow-md">💞</span>
        </motion.div>
      </section>

      {/* SEÇÃO 2: TEXTOS E O CORAÇÃO SE DISSOLVENDO (MAIS LENTO) */}
      <section className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center relative z-10">
        
        {/* CORAÇÃO GIGANTE - Tempo aumentado para 3.5 segundos */}
        <motion.div
          initial={{ scale: 0.5, opacity: 1, filter: "blur(0px)" }}
          whileInView={{ scale: 7, opacity: 0, filter: "blur(15px)" }}
          transition={{ duration: 3.5, ease: "easeOut" }}
          viewport={{ once: false, margin: "-100px" }}
          className="text-8xl absolute pointer-events-none flex items-center justify-center text-rose-500 z-50"
        >
          ❤️
        </motion.div>
        
        {/* Título - Aparece após o coração começar a abrir */}
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-3xl sm:text-4xl font-bold text-rose-400 mb-6 drop-shadow-lg"
        >
          Rafael meu amor
        </motion.h1>

        {/* Contador - Aparece logo após o título */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-base sm:text-lg font-medium text-rose-100/90 mb-10 tracking-wide"
        >
          {tempoJuntos}
        </motion.p>

        {/* Texto final - Aparece por último, com o coração já dissolvido */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="text-zinc-300 space-y-6 max-w-lg leading-relaxed bg-black/20 p-6 rounded-2xl backdrop-blur-sm border border-white/5"
        >
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software including versions of Lorem Ipsum.</p>
         
        </motion.div>

      </section>
    </div>
  );
}
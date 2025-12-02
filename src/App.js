import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowLeft, Share2, MessageCircle } from 'lucide-react';

const quizzes = [
  {
    id: 1,
    title: "Que Pássaro És?",
    emoji: "🦅",
    description: "Descobre que ave representa a tua personalidade!",
    questions: [
      {
        q: "Como passas o teu tempo livre?",
        options: ["A explorar novos lugares", "Relaxado em casa", "Com amigos a conversar", "A trabalhar em projetos"]
      },
      {
        q: "Qual é o teu superpoder ideal?",
        options: ["Voar", "Invisibilidade", "Super força", "Ler mentes"]
      },
      {
        q: "Que tipo de música preferes?",
        options: ["Rock", "Clássica", "Pop", "Jazz"]
      },
      {
        q: "Como lidas com conflitos?",
        options: ["Confronto direto", "Evito", "Procuro compromisso", "Analiso friamente"]
      }
    ],
    results: [
      { name: "Águia", emoji: "🦅", desc: "Forte, independente e visionário! Tens uma perspetiva ampla da vida." },
      { name: "Coruja", emoji: "🦉", desc: "Sábio e observador. Preferes a tranquilidade e a reflexão profunda." },
      { name: "Papagaio", emoji: "🦜", desc: "Social, colorido e comunicativo! Adoras estar rodeado de pessoas." },
      { name: "Pinguim", emoji: "🐧", desc: "Leal, trabalhador e adaptável. És um verdadeiro espírito de equipa!" }
    ]
  },
  {
    id: 2,
    title: "Qual é a Tua Pizza Ideal?",
    emoji: "🍕",
    description: "Descobre que sabor de pizza combina contigo!",
    questions: [
      {
        q: "Descreve a tua personalidade:",
        options: ["Clássico e confiável", "Aventureiro e ousado", "Simples e autêntico", "Sofisticado e único"]
      },
      {
        q: "O teu estilo de férias ideal:",
        options: ["Praia relaxante", "Aventura na montanha", "City tour cultural", "Resort all-inclusive"]
      },
      {
        q: "Como te vestes normalmente?",
        options: ["Casual e confortável", "Trendy e moderno", "Minimalista", "Elegante"]
      },
      {
        q: "Filme favorito?",
        options: ["Comédia romântica", "Ação", "Drama", "Terror"]
      }
    ],
    results: [
      { name: "Margherita", emoji: "🍕", desc: "Clássico atemporal! Aprecias a simplicidade e a autenticidade." },
      { name: "Pepperoni", emoji: "🌶️", desc: "Popular e cheio de energia! Tens personalidade forte e marcante." },
      { name: "Havaiana", emoji: "🍍", desc: "Ousado e controverso! Não tens medo de ser diferente." },
      { name: "Quattro Formaggi", emoji: "🧀", desc: "Sofisticado e refinado. Aprecias as coisas boas da vida!" }
    ]
  },
  {
    id: 3,
    title: "Que Super-Herói És?",
    emoji: "🦸",
    description: "Descobre o teu alter-ego heroico!",
    questions: [
      {
        q: "O teu maior medo:",
        options: ["Falhar os outros", "Perder controlo", "Solidão", "Ser esquecido"]
      },
      {
        q: "A tua maior força:",
        options: ["Coragem", "Inteligência", "Empatia", "Determinação"]
      },
      {
        q: "Onde preferes lutar?",
        options: ["No céu", "Nas sombras", "Em equipa", "Sozinho"]
      },
      {
        q: "O teu lema:",
        options: ["Nunca desistir", "Justiça acima de tudo", "Proteger os fracos", "A vingança é minha"]
      }
    ],
    results: [
      { name: "Super-Homem", emoji: "💪", desc: "Símbolo de esperança! És altruísta e incrivelmente forte." },
      { name: "Batman", emoji: "🦇", desc: "O cavaleiro das trevas! Estratégico e misterioso." },
      { name: "Homem-Aranha", emoji: "🕷️", desc: "Amigável da vizinhança! Equilibras responsabilidade com humor." },
      { name: "Mulher Maravilha", emoji: "⚔️", desc: "Guerreiro e compassivo! Lutas pela paz e justiça." }
    ]
  },
  {
    id: 4,
    title: "Qual é a Tua Era?",
    emoji: "⏰",
    description: "Em que época devias ter nascido?",
    questions: [
      {
        q: "O teu estilo musical favorito:",
        options: ["Rock n' Roll", "Disco", "Grunge", "Indie"]
      },
      {
        q: "Tecnologia ou simplicidade?",
        options: ["Prefiro cartas escritas à mão", "Amo tecnologia moderna", "Um equilíbrio saudável", "Vintage é cool"]
      },
      {
        q: "O teu look ideal:",
        options: ["Elegante e formal", "Colorido e livre", "Rebelde e alternativo", "Minimalista moderno"]
      },
      {
        q: "Atividade de fim de semana:",
        options: ["Baile elegante", "Festival de música", "Cinema independente", "Café com amigos"]
      }
    ],
    results: [
      { name: "Anos 50", emoji: "🎸", desc: "És clássico e elegante! Aprecias os bons costumes e o rock n' roll." },
      { name: "Anos 70", emoji: "🕺", desc: "Paz e amor! És livre, colorido e cheio de energia positiva." },
      { name: "Anos 90", emoji: "📼", desc: "A era dourada! És autêntico, com atitude e estilo próprio." },
      { name: "Futuro", emoji: "🚀", desc: "Visionário e inovador! Estás sempre à frente do teu tempo." }
    ]
  },
  {
    id: 5,
    title: "Que Sobremesa És?",
    emoji: "🍰",
    description: "Descobre que doce representa a tua essência!",
    questions: [
      {
        q: "Como os outros te veem?",
        options: ["Doce e acolhedor", "Sofisticado", "Divertido e colorido", "Intenso e marcante"]
      },
      {
        q: "A tua manhã perfeita:",
        options: ["Pequeno-almoço tranquilo", "Brunch com amigos", "Café rápido", "Dormir até tarde"]
      },
      {
        q: "Qual é o teu elemento?",
        options: ["Terra", "Ar", "Fogo", "Água"]
      },
      {
        q: "O teu mood geral:",
        options: ["Relaxado", "Energético", "Romântico", "Misterioso"]
      }
    ],
    results: [
      { name: "Brownie", emoji: "🍫", desc: "Intenso e irresistível! Tens uma personalidade marcante." },
      { name: "Cheesecake", emoji: "🍰", desc: "Sofisticado e cremoso! És elegante e refinado." },
      { name: "Donuts", emoji: "🍩", desc: "Colorido e alegre! Espalhas felicidade por onde passas." },
      { name: "Tiramisu", emoji: "☕", desc: "Clássico italiano! És romântico com um toque de mistério." }
    ]
  },
  {
    id: 6,
    title: "Que Elemento da Natureza És?",
    emoji: "🌊",
    description: "Descobre a força natural que te representa!",
    questions: [
      {
        q: "Como reages ao stress?",
        options: ["Mantenho-me calmo", "Explodo", "Adapto-me", "Planeio cuidadosamente"]
      },
      {
        q: "O teu ambiente ideal:",
        options: ["Praia", "Montanha", "Floresta", "Deserto"]
      },
      {
        q: "Qual destas palavras te define?",
        options: ["Fluido", "Estável", "Livre", "Ardente"]
      },
      {
        q: "Como tomas decisões?",
        options: ["Com o coração", "Com lógica", "Instintivamente", "Impulsivamente"]
      }
    ],
    results: [
      { name: "Água", emoji: "🌊", desc: "Fluído e adaptável! Tens profundidade emocional e calma." },
      { name: "Terra", emoji: "🌍", desc: "Firme e confiável! És a base sólida de qualquer grupo." },
      { name: "Ar", emoji: "💨", desc: "Livre e intelectual! Adoras liberdade e novas ideias." },
      { name: "Fogo", emoji: "🔥", desc: "Apaixonado e intenso! Tens energia contagiante." }
    ]
  },
  {
    id: 7,
    title: "Qual é o Teu Superpoder Secreto?",
    emoji: "✨",
    description: "Todos temos um talento especial escondido!",
    questions: [
      {
        q: "As pessoas pedem-te ajuda para:",
        options: ["Resolver problemas", "Animar o ambiente", "Ouvir e aconselhar", "Organizar eventos"]
      },
      {
        q: "Qual seria o teu trabalho dos sonhos?",
        options: ["Inventor", "Artista", "Psicólogo", "Líder de equipa"]
      },
      {
        q: "O que fazes melhor sob pressão?",
        options: ["Encontrar soluções criativas", "Manter todos motivados", "Acalmar a situação", "Coordenar ações"]
      },
      {
        q: "Como aprendes melhor?",
        options: ["Experimentando", "Criando", "Conversando", "Praticando"]
      }
    ],
    results: [
      { name: "Superinteligência", emoji: "🧠", desc: "És um génio da resolução de problemas! Vês soluções que outros não veem." },
      { name: "Carisma Magnético", emoji: "⭐", desc: "As pessoas adoram estar perto de ti! Tens o dom de inspirar." },
      { name: "Empatia Profunda", emoji: "❤️", desc: "Consegues entender e ajudar os outros como ninguém!" },
      { name: "Liderança Natural", emoji: "👑", desc: "Nasceste para liderar! Sabes unir pessoas e alcançar objetivos." }
    ]
  },
  {
    id: 8,
    title: "Que Destino de Viagem És?",
    emoji: "✈️",
    description: "Descobre o lugar perfeito que representa a tua alma!",
    questions: [
      {
        q: "O teu ritmo de vida:",
        options: ["Relaxado", "Moderado", "Acelerado", "Imprevisível"]
      },
      {
        q: "Preferes:",
        options: ["História e cultura", "Natureza e aventura", "Vida noturna", "Gastronomia"]
      },
      {
        q: "O teu clima ideal:",
        options: ["Tropical quente", "Temperado ameno", "Frio refrescante", "Deserto seco"]
      },
      {
        q: "Tipo de acomodação:",
        options: ["Resort luxuoso", "Hostel animado", "Cabana isolada", "Hotel boutique"]
      }
    ],
    results: [
      { name: "Bali", emoji: "🏝️", desc: "Espiritual e relaxante! Buscas equilíbrio e conexão com a natureza." },
      { name: "Tóquio", emoji: "🗼", desc: "Moderno e vibrante! Adoras tecnologia, cultura e energia urbana." },
      { name: "Islândia", emoji: "🌋", desc: "Único e misterioso! Aprecias beleza natural e aventura." },
      { name: "Paris", emoji: "🗼", desc: "Romântico e cultural! És sofisticado e aprecias arte e história." }
    ]
  },
  {
    id: 9,
    title: "Que Tipo de Café És?",
    emoji: "☕",
    description: "A tua personalidade numa chávena!",
    questions: [
      {
        q: "Como começas o dia?",
        options: ["Com calma e ritual", "Rápido e eficiente", "Doce e reconfortante", "Forte e intenso"]
      },
      {
        q: "O teu nível de energia:",
        options: ["Constante e equilibrado", "Explosões curtas", "Suave e prolongado", "Intenso e duradouro"]
      },
      {
        q: "Gostas de:",
        options: ["Coisas simples", "Experimentar novidades", "Conforto e tradição", "Experiências intensas"]
      },
      {
        q: "Como socializas?",
        options: ["Conversas profundas", "Encontros rápidos", "Em grupos grandes", "Momentos íntimos"]
      }
    ],
    results: [
      { name: "Espresso", emoji: "☕", desc: "Puro e intenso! És direto, forte e vais direto ao assunto." },
      { name: "Cappuccino", emoji: "🥛", desc: "Equilibrado e reconfortante! Misturas força com doçura." },
      { name: "Frappuccino", emoji: "🥤", desc: "Doce e refrescante! És jovem de espírito e adoras diversão." },
      { name: "Café Filtrado", emoji: "☕", desc: "Clássico e autêntico! Aprecias simplicidade e tradição." }
    ]
  },
  {
    id: 10,
    title: "Qual é o Teu Tipo de Inteligência?",
    emoji: "🎓",
    description: "Descobre como o teu cérebro brilha!",
    questions: [
      {
        q: "Aprendes melhor quando:",
        options: ["Lês e escreves", "Fazes e moves-te", "Ouves e falas", "Visualizas imagens"]
      },
      {
        q: "O que te fascina mais?",
        options: ["Padrões e lógica", "Pessoas e emoções", "Música e ritmo", "Espaço e design"]
      },
      {
        q: "Como resolves problemas?",
        options: ["Analiso dados", "Falo com outros", "Crio algo", "Uso intuição"]
      },
      {
        q: "O teu hobby ideal:",
        options: ["Jogos de estratégia", "Desporto", "Tocar instrumento", "Pintura/Fotografia"]
      }
    ],
    results: [
      { name: "Lógico-Matemática", emoji: "🔢", desc: "Mestre dos padrões! És excelente com números e resolução de problemas." },
      { name: "Interpessoal", emoji: "👥", desc: "Génio social! Entendes pessoas como ninguém." },
      { name: "Musical", emoji: "🎵", desc: "Ouvido absoluto! Tens ritmo e sensibilidade artística." },
      { name: "Espacial", emoji: "🎨", desc: "Visão de artista! Pensas em imagens e és criativo." }
    ]
  }
];

export default function QuizApp() {
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Carrega Google AdSense quando o componente montar
    const script = document.createElement('script');
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX";
    script.async = true;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, []);

  const startQuiz = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setResult(null);
  };

  const handleAnswer = (answerIndex) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < currentQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    const sum = finalAnswers.reduce((a, b) => a + b, 0);
    const resultIndex = sum % currentQuiz.results.length;
    setResult(currentQuiz.results[resultIndex]);
    setShowResult(true);
  };

  const goHome = () => {
    setCurrentQuiz(null);
    setShowResult(false);
  };

  const shareResult = () => {
    if (navigator.share) {
      navigator.share({
        title: `Eu sou ${result.name}!`,
        text: `Fiz o quiz "${currentQuiz.title}" e descobri que sou ${result.name}! ${result.desc}`,
      });
    } else {
      alert('Partilha esta página com os teus amigos!');
    }
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `🎉 Eu sou ${result.name}! ${result.emoji}\n\n` +
      `Fiz o quiz "${currentQuiz.title}" no QuizMania e descobri que sou ${result.name}!\n\n` +
      `${result.desc}\n\n` +
      `Faz tu também: ${window.location.origin}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  if (!currentQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
        {/* Header com espaço para publicidade */}
        <div className="bg-white shadow-lg">
          <div className="max-w-6xl mx-auto p-4">
            <ins className="adsbygoogle"
                 style={{ display: 'block' }}
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="YYYYYYYYYY"
                 data-ad-format="horizontal"
                 data-full-width-responsive="true"></ins>
          </div>
        </div>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse mr-3" />
            <h1 className="text-5xl md:text-6xl font-black text-white drop-shadow-2xl">
              QuizMania
            </h1>
            <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse ml-3" />
          </div>
          <p className="text-xl md:text-2xl text-white font-semibold mb-2">
            Descobre mais sobre ti de forma divertida!
          </p>
          <p className="text-lg text-white/90 mb-12">
            Escolhe um quiz e diverte-te 🎉
          </p>

          {/* Grid de Quizzes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                onClick={() => startQuiz(quiz)}
                className="bg-white rounded-2xl shadow-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-3xl"
              >
                <div className="text-6xl mb-4">{quiz.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {quiz.title}
                </h3>
                <p className="text-gray-600 mb-4">{quiz.description}</p>
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all">
                  Começar Quiz
                </button>
              </div>
            ))}
          </div>

          {/* Espaço para publicidade lateral no desktop */}
          <div className="mt-12 bg-white/90 backdrop-blur rounded-2xl p-6 shadow-xl">
            <ins className="adsbygoogle"
                 style={{ display: 'block' }}
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="YYYYYYYYYY"
                 data-ad-format="rectangle"></ins>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white/10 backdrop-blur mt-12 py-6 text-center text-white">
          <p className="text-sm">© 2024 QuizMania - Todos os direitos reservados</p>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          {/* Espaço publicidade topo */}
          <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <p className="text-gray-500 text-sm">📢 Publicidade (728x90)</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center">
            <button
              onClick={goHome}
              className="flex items-center text-gray-600 hover:text-gray-800 mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar aos Quizzes
            </button>

            <div className="text-8xl mb-6 animate-bounce">{result.emoji}</div>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-4">
              Tu és {result.name}!
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {result.desc}
            </p>

            {/* Espaço publicidade meio */}
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 mb-8">
              <p className="text-gray-500">📢 Publicidade (300x250)</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={shareWhatsApp}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-8 rounded-full hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Partilhar no WhatsApp
              </button>

              <button
                onClick={shareResult}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-4 px-8 rounded-full hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Partilhar
              </button>
              
              <button
                onClick={goHome}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Outro Quiz
              </button>
            </div>
          </div>

          {/* Espaço publicidade fundo */}
          <div className="bg-white rounded-xl shadow-lg p-4 mt-6">
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <p className="text-gray-500 text-sm">📢 Publicidade (728x90)</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = currentQuiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Espaço publicidade topo */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <p className="text-gray-500 text-sm">📢 Publicidade (728x90)</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <button
            onClick={goHome}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </button>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-600">
                Pergunta {currentQuestion + 1} de {currentQuiz.questions.length}
              </span>
              <span className="text-4xl">{currentQuiz.emoji}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
            {question.q}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className="w-full bg-gradient-to-r from-purple-100 to-pink-100 hover:from-purple-200 hover:to-pink-200 text-gray-800 font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 hover:shadow-lg text-left"
              >
                <span className="text-lg">{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Espaço publicidade fundo */}
        <div className="bg-white rounded-xl shadow-lg p-4 mt-6">
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <p className="text-gray-500 text-sm">📢 Publicidade (300x250)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
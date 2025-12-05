import axios from 'axios';

const DEEPSEEK_API_KEY = process.env.REACT_APP_DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

class DeepSeekService {
    constructor() {
    this.client = axios.create({
    baseURL: DEEPSEEK_API_URL,
    headers: {
    'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
    'Content-Type': 'application/json'
    },
    timeout: 30000
    });
}

    // Generar preguntas de trivia usando DeepSeek
    async generateTriviaQuestions(category, difficulty, numberOfQuestions = 5) {
      // GUARDAR LA DIFICULTAD ACTUAL PARA USARLA DESPUÉS
    this.currentDifficulty = difficulty;
    this.currentCategory = category;
    
    const prompt = this.buildTriviaPrompt(category, difficulty, numberOfQuestions);

    try {
    const response = await this.client.post('', {
        model: 'deepseek-chat',
    messages: [
        {
    role: 'system',
    content: 'Eres un experto en generar preguntas de trivia educativas y entretenidas. Siempre respondes con un JSON válido.'
        },
        {
    role: 'user',
    content: prompt
        }
    ],
    temperature: 0.7,
    max_tokens: 2000
    })

    const content = response.data.choices[0].message.content;
      return this.parseTriviaResponse(content, difficulty); // ✅ Pasar dificultad
    } catch (error) {
    console.error('Error generating trivia questions:', error);
    throw new Error('Failed to generate questions. Please try again.');
    }
}

    // Analizar el desempeño del jugador usando IA
    async analyzePerformance(questions, userAnswers, totalTime) {
    const analysisPrompt = this.buildAnalysisPrompt(questions, userAnswers, totalTime);
    
    try {
    const response = await this.client.post('', {
        model: 'deepseek-chat',
    messages: [
        {
    role: 'system',
    content: 'Eres un tutor educativo experto en análisis de desempeño. Proporciona feedback constructivo y sugerencias específicas.'
        },
        {
    role: 'user',
    content: analysisPrompt
        }
    ],
    temperature: 0.5,
    max_tokens: 1000
    })

    return response.data.choices[0].message.content;
    } catch (error) {
    console.error('Error analyzing performance:', error);
    return this.getDefaultAnalysis(userAnswers);
    }
}

    buildTriviaPrompt(category, difficulty, numberOfQuestions) {
    const categoryNames = {
    'science-technology': 'Ciencia y Tecnología',
    'history-culture': 'Historia y Cultura',
    'sports-recreation': 'Deportes y Recreación',
    'mixed-topics': 'Temas Variados'
    }

    const difficultyNames = {
    'easy': 'fácil',
    'medium': 'media',
    'hard': 'difícil'
    }

    return `
    Genera exactamente ${numberOfQuestions} preguntas de trivia en español sobre ${categoryNames[category]} con dificultad ${difficultyNames[difficulty]}.

    FORMATO REQUERIDO (JSON VÁLIDO):
    {
    "questions": [
        {
    "question": "Texto de la pregunta aquí?",
    "options": ["Opción A", "Opción B", "Opción C", "Opción D"],
    "correctAnswer": 0,
    "explanation": "Explicación breve aquí"
        }
    ]


    REGLAS ESTRICTAS:
    - Solo ${numberOfQuestions} preguntas, ni una más ni una menos
    - Las preguntas deben ser en español
    - Las opciones deben ser claras y solo UNA correcta
    - correctAnswer debe ser 0, 1, 2 o 3 (índice de la opción correcta)
    - Incluye explicaciones educativas
    - Responde ÚNICAMENTE con el JSON, sin texto adicional
    - Dificultad: ${difficultyNames[difficulty]}
    `;
}

    parseTriviaResponse(content, difficulty) {
    try {
      // Limpiar y extraer JSON
    const cleanedContent = content.replace(/```json|```/g, '').trim();
    const jsonMatch = cleanedContent.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
    const parsed = JSON.parse(jsonMatch[0]);
    
      // ✅ VALIDAR Y AGREGAR DIFICULTAD A CADA PREGUNTA
    if (parsed.questions && Array.isArray(parsed.questions)) {
        parsed.questions = parsed.questions.map(question => ({
    ...question,
      difficulty: difficulty // ✅ Usar la dificultad pasada como parámetro
        }));
        return parsed;
    }
    }
    throw new Error('Invalid JSON format');
    } catch (error) {
    console.error('Error parsing AI response:', error);
    console.log('Content was:', content);
    // ✅ DEVOLVER PREGUNTAS DE DEMO CON DIFICULTAD CORRECTA
    return this.getDemoQuestions('mixed-topics', 5, difficulty);
    }
}

    // ✅ MEJORAR LAS PREGUNTAS DE DEMO CON DIFICULTAD
    getDemoQuestions(category, numberOfQuestions, difficulty = 'medium') {
    const demoQuestions = {
    'science-technology': [
        {
        question: "¿Qué lenguaje de programación se utiliza principalmente para desarrollar aplicaciones Android?",
        options: ["Java", "Python", "C++", "JavaScript"],
        correctAnswer: 0,
        explanation: "Java ha sido el lenguaje principal para desarrollo Android, aunque Kotlin ahora es también oficialmente soportado.",
        difficulty: difficulty // ✅ Incluir dificultad
    },
    {
        question: "¿Qué significa la sigla 'HTML' en el contexto de desarrollo web?",
        options: [
    "HyperText Markup Language",
    "HighTech Modern Language", 
    "Hyper Transfer Markup Protocol",
    "Home Tool Markup Language"
        ],
        correctAnswer: 0,
        explanation: "HTML significa HyperText Markup Language, el lenguaje estándar para crear páginas web.",
        difficulty: difficulty // ✅ Incluir dificultad
    },
    {
        question: "¿Qué compañía desarrolló el sistema operativo Linux?",
        options: ["Microsoft", "Apple", "Linus Torvalds", "Google"],
        correctAnswer: 2,
        explanation: "Linux fue desarrollado por Linus Torvalds en 1991.",
        difficulty: difficulty // ✅ Incluir dificultad
    }
    ],
    'history-culture': [
    {
        question: "¿En qué año cayó el Muro de Berlín?",
        options: ["1987", "1989", "1991", "1985"],
        correctAnswer: 1,
        explanation: "El Muro de Berlín cayó el 9 de noviembre de 1989.",
        difficulty: difficulty // ✅ Incluir dificultad
    },
    {
        question: "¿Quién pintó la Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Miguel Ángel"],
        correctAnswer: 2,
        explanation: "La Mona Lisa fue pintada por Leonardo da Vinci en el siglo XVI.",
        difficulty: difficulty // ✅ Incluir dificultad
    }
    ],
    'sports-recreation': [
    {
        question: "¿Cuántos jugadores hay en un equipo de fútbol en el campo?",
        options: ["9", "10", "11", "12"],
        correctAnswer: 2,
        explanation: "Cada equipo de fútbol tiene 11 jugadores en el campo durante el juego.",
        difficulty: difficulty // ✅ Incluir dificultad
    },
    {
        question: "¿En qué deporte se usa una raqueta?",
        options: ["Fútbol", "Tenis", "Béisbol", "Baloncesto"],
        correctAnswer: 1,
        explanation: "El tenis es un deporte donde se usa raqueta para golpear la pelota.",
        difficulty: difficulty // ✅ Incluir dificultad
    }
    ],
    'mixed-topics': [
    {
        question: "¿Cuál es el planeta más grande del sistema solar?",
        options: ["Tierra", "Marte", "Júpiter", "Saturno"],
        correctAnswer: 2,
        explanation: "Júpiter es el planeta más grande del sistema solar.",
        difficulty: difficulty // ✅ Incluir dificultad
    },
    {
        question: "¿Quién escribió 'Cien años de soledad'?",
        options: [
    "Mario Vargas Llosa", 
    "Gabriel García Márquez", 
    "Pablo Neruda", 
    "Julio Cortázar"
        ],
        correctAnswer: 1,
        explanation: "Gabriel García Márquez escribió 'Cien años de soledad'.",
        difficulty: difficulty // ✅ Incluir dificultad
    }
    ]
    }

    const questions = demoQuestions[category] || demoQuestions['mixed-topics'];
    return {
    questions: questions.slice(0, numberOfQuestions)
    };
}

    getDefaultAnalysis(userAnswers) {
    const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
      const accuracy = (correctAnswers / userAnswers.length) * 100;
    
    return `
    ## Análisis de Desempeño
    
    **Resultados:**
    - Respuestas correctas: ${correctAnswers}/${userAnswers.length}
    - Precisión: ${accuracy.toFixed(1)}%

    **Recomendaciones generales:**
    - Sigue practicando regularmente
    - Tómate tu tiempo para leer cada pregunta cuidadosamente
    - Considera repasar los temas donde tuviste más dificultades

    ¡Sigue así! Cada juego es una oportunidad para aprender.
    `;
}

    buildAnalysisPrompt(questions, userAnswers, totalTime) {
    const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
      const accuracy = (correctAnswers / questions.length) * 100;
    const averageTime = userAnswers.reduce((sum, answer) => sum + answer.timeSpent, 0) / questions.length;
    
    return `
    Analiza el desempeño en un juego de trivia y proporciona feedback educativo en español.
    
    Estadísticas:
    - Preguntas totales: ${questions.length}
    - Respuestas correctas: ${correctAnswers}
    - Precisión: ${accuracy.toFixed(1)}%
    - Tiempo total: ${totalTime} segundos
    - Tiempo promedio por pregunta: ${averageTime.toFixed(1)}s

    Preguntas y respuestas del usuario:
    ${questions.map((q, i) => `
    Pregunta ${i + 1}: ${q.question}
    Respuesta del usuario: ${userAnswers[i]?.selectedAnswer || 'No respondida'}
    Correcta: ${q.options[q.correctAnswer]}
    ¿Acertó?: ${userAnswers[i]?.isCorrect ? 'Sí' : 'No'}
    Tiempo empleado: ${userAnswers[i]?.timeSpent || 0}s
    `).join('\n')}

    Proporciona un análisis en español con:
    1. Evaluación general del desempeño
    2. Áreas de fortaleza identificadas
    3. Puntos específicos de mejora
    4. Sugerencias de estudio personalizadas
    5. Feedback motivacional y alentador

    Sé constructivo, educativo y positivo.
    `;
}
}

export default new DeepSeekService();
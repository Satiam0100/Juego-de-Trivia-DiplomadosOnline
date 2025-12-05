// Utilidades generales para la aplicación

// Decodificar entidades HTML
export const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
};

// Mezclar array (Fisher-Yates shuffle)
export const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Formatear tiempo en segundos a MM:SS
export const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Calcular porcentaje
export const calculatePercentage = (part, total) => {
    return total > 0 ? Math.round((part / total) * 100) : 0;
};

// Generar ID único
export const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Validar email (para futuras funcionalidades)
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Guardar en localStorage
export const saveToLocalStorage = (key, data) => {
    try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
    } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
    }
};

// Leer de localStorage
export const getFromLocalStorage = (key, defaultValue = null) => {
    try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
    }
};

// Capitalizar primera letra
export const capitalizeFirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Obtener nombre de categoría por ID
export const getCategoryName = (categoryId) => {
    const categories = {
    'science-technology': 'Science & Technology',
    'history-culture': 'History & Culture',
    'sports-recreation': 'Sports & Recreation',
    'mixed-topics': 'Mixed Topics'
    };
    return categories[categoryId] || 'Mixed Topics';
};

// Obtener nombre de dificultad por ID
export const getDifficultyName = (difficultyId) => {
    const difficulties = {
    'easy': 'Easy',
    'medium': 'Medium',
    'hard': 'Hard'
    };
    return difficulties[difficultyId] || 'Medium';
};

// Calcular puntos basados en dificultad y tiempo
export const calculatePoints = (isCorrect, timeSpent, difficulty) => {
    if (!isCorrect) return 0;
    
    const basePoints = {
    'easy': 50,
    'medium': 100,
    'hard': 150
    };
    
    const timeBonus = Math.max(0, 30 - timeSpent) * 2;
    return basePoints[difficulty] + timeBonus;
};

// Exportar todas las utilidades
export default {
    decodeHTML,
    shuffleArray,
    formatTime,
    calculatePercentage,
    generateId,
    isValidEmail,
    saveToLocalStorage,
    getFromLocalStorage,
    capitalizeFirst,
    getCategoryName,
    getDifficultyName,
    calculatePoints
};
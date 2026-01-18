# Goal Tracker AI

Aquesta aplicació ajuda als usuaris a assolir els seus objectius mitjançant la generació de plans d'acció personalitzats amb Intel·ligència Artificial.

## Estructura del Projecte

El projecte està dividit en dues parts principals:

- **Frontend**: Una aplicació mòbil i web construïda amb React Native (Expo).
- **Backend**: Una API REST construïda amb Python (FastAPI) que gestiona la lògica de la IA.

## Requisits Previs

- Node.js i npm
- Python 3.8+
- Compte d'Expo (opcional, per a l'app mòbil)

## Instal·lació i Execució

### Backend

1. Navega a la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Crea un entorn virtual i activa'l:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```
3. Instal·la les dependències:
   ```bash
   pip install -r requirements.txt
   ```
4. Executa el servidor:
   ```bash
   uvicorn app.main:app --reload
   ```
   El backend estarà disponible a `http://localhost:8000`.

### Frontend

1. Navega a la carpeta `frontend`:
   ```bash
   cd frontend
   ```
2. Instal·la les dependències:
   ```bash
   npm install
   ```
   *Nota: Si no tens les dependències de navegació instal·lades, potser necessitis executar:*
   ```bash
   npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
   ```
3. Executa l'aplicació:
   ```bash
   npm start
   ```
   Pots obrir l'app amb l'app "Expo Go" al teu mòbil o en un emulador.

## Git

Per pujar aquest repositori:

1. Inicialitza git (ja fet si has utilitzat l'script):
   ```bash
   git init
   ```
2. Afegeix els fitxers:
   ```bash
   git add .
   git commit -m "Initial commit"
   ```
3. Afegeix el teu repositori remot i fes push:
   ```bash
   git remote add origin <URL_DEL_TEU_REPO>
   git push -u origin master
   ```

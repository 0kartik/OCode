# OCode - Deterministic Code Solutions

> Stop Guessing. Start Optimizing.

OCode is a web application that generates deterministic, optimized, and explainable code solutions based on clearly defined constraints. Get the right approach for your specific needs - whether it's interview preparation, learning, or production code.

## Features

- **Deterministic Output**: Same input always produces the same output
- **Optimization-Driven**: Choose between time efficiency, space efficiency, or code readability
- **Use Case Specific**: Tailored solutions for interviews, learning, or production
- **Clear Explanations**: Understand the approach, complexity, and trade-offs
- **Multi-Language Support**: Python, JavaScript, TypeScript, Java, C++, C#, Go, Rust, Ruby, Swift

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase Edge Functions
- OpenAI GPT-4o-mini

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- Supabase account
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ocode
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Update `.env` with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up OpenAI API key in Supabase:

The Edge Function requires an OpenAI API key to generate solutions. This is automatically configured in your Supabase project.

To use your own OpenAI API key:
- Go to [OpenAI Platform](https://platform.openai.com/api-keys)
- Create an API key
- The key is automatically configured in your Supabase Edge Function environment

### Development

Run the development server:
```bash
npm run dev
```

### Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Usage

1. **Enter Problem**: Describe the coding problem you want to solve
2. **Select Language**: Choose your preferred programming language
3. **Choose Use Case**: Interview, Learning, or Production
4. **Set Priority**: Time efficiency, Space efficiency, or Code readability
5. **Generate**: Click "Generate Solution" to get your optimized code

## Output Format

Each solution includes:
- **Approach**: High-level strategy and reasoning
- **Complexity Analysis**: Time and space complexity
- **Optimized Code**: Clean, production-ready implementation
- **Trade-offs**: What was optimized and what was sacrificed

## Architecture

```
Frontend (React + Vite)
    ↓
Supabase Edge Function
    ↓
OpenAI API (GPT-4o-mini)
```

The Edge Function uses a deterministic prompt with low temperature (0.1) to ensure consistent outputs for the same inputs.

## Cost Considerations

- **Frontend Hosting**: Free (Netlify, Vercel, Cloudflare Pages)
- **Supabase**: Free tier available
- **OpenAI API**: Pay-per-use (GPT-4o-mini is cost-effective at $0.15/1M input tokens)

## Future Enhancements

- [ ] Save previous solutions (local storage)
- [ ] Compare different optimization priorities
- [ ] Syntax highlighting for code display
- [ ] Export solutions as markdown/PDF
- [ ] Support for more programming languages
- [ ] Code execution and benchmarking

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

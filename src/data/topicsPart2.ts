import { TopicData } from '../types/learning';

export const TOPICS_PART_2: TopicData[] = [
  {
    slug: 'tokens-and-context-windows',
    title: 'Tokens and Context Windows',
    category: 'Generative AI & LLMs',
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    illustrationUrl: '/src/assets/images/edu_prompt_tokens_1796033321440.jpg',
    illustrationCaption: 'Subword token blocks aligned inside a calibrated Transformer context window frame.',
    diagramType: 'token-window',
    diagramTitle: 'Live Subword Tokenizer & Context Window Simulator',
    diagramSubtitle: 'Type or choose sample text below and adjust the context budget slider to observe subword chunking, token counts, and truncation thresholds.',
    flashcard: {
      question: 'What are tokens and context windows in Large Language Models, and why do they govern model memory?',
      answer: 'Tokens are the subword, character, or punctuation units into which text is split before processing, while the context window is the maximum total number of input + output tokens an LLM can attend to at once.',
      shortExplanation: 'LLMs do not read words directly—they read integer token IDs (roughly 3–4 English characters per token). Anything beyond the context window falls outside the model’s working memory.',
      keywords: ['Subword Tokenization', 'Byte Pair Encoding (BPE)', 'Context Window', 'KV Cache', 'Lost in the Middle'],
      practicalExample: 'The word "tokenization" often splits into two tokens ("token" + "ization"), whereas a common word like "learning" is typically one token.'
    },
    overview: {
      definition: 'A token is the atomic discrete text unit (subword, character, or symbol) processed by a language model’s vocabulary; a context window is the fixed maximum token capacity (input prompt + generated output) visible to self-attention during a single forward pass.',
      introduction: 'Understanding tokenization and context limits explains many surprising LLM behaviors—why models struggle with character-level spelling, why non-English languages sometimes cost more tokens, and why stuffing 100,000 tokens can still degrade recall if critical facts sit buried mid-prompt.',
      objectives: [
        'Explain why modern LLMs use subword tokenization (BPE / WordPiece / SentencePiece) instead of pure words or characters.',
        'Calculate approximate token counts from word counts and understand cost/latency impact.',
        'Describe how context windows act as working memory backed by KV-cache memory.',
        'Diagnose "Lost in the Middle" degradation and truncation bugs.'
      ],
      prerequisites: ['large-language-models']
    },
    explanation: {
      conceptual: [
        'If a model treated every unique word in human languages as a vocabulary entry, its embedding matrix would explode into millions of rare words and still fail on typos or new slang. Conversely, character-by-character tokenization keeps the vocabulary tiny but makes sequences prohibitively long for attention. Subword algorithms like Byte Pair Encoding (BPE) strike the sweet spot: frequent words stay whole tokens, while rare words decompose into reusable roots and suffixes.',
        'Every token inside a prompt shares the same finite context window budget alongside the model’s generated response. Because self-attention computes pairwise relationships across active tokens (and caches Key/Value states in GPU memory), larger contexts demand substantially more memory and latency.'
      ],
      terminology: [
        { term: 'Byte Pair Encoding (BPE)', definition: 'A data-compression-inspired algorithm that iteratively merges the most frequent adjacent character/byte pairs to build a subword vocabulary.' },
        { term: 'Vocabulary Size', definition: 'Total unique token IDs known to a model (commonly 32,000 to 256,000+ entries).' },
        { term: 'KV Cache', definition: 'Cached Key and Value tensors from prior tokens that avoid recomputing attention for earlier context during generation.' },
        { term: 'Lost in the Middle', definition: 'Empirical phenomenon where LLMs recall information placed at the very start or end of long contexts better than details buried in the center.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Text Normalization & Pre-tokenization', description: 'Raw UTF-8 text is normalized and split around whitespace or punctuation boundaries.' },
        { stepNumber: 2, title: 'Subword Merge Rules (BPE)', description: 'Characters merge greedily according to learned merge frequencies into integer token IDs.' },
        { stepNumber: 3, title: 'Context Window Allocation', description: 'System instructions, retrieved documents, chat history, and reserved output tokens must sum <= max context length.' },
        { stepNumber: 4, title: 'Attention & Output Streaming', description: 'As new tokens generate, they append to the active window until reaching stop tokens or budget exhaustion.' }
      ],
      components: [
        { name: 'Tokenizer Vocabulary & Merge Table', role: 'Bijective mapping between text pieces and integer IDs.' },
        { name: 'Input Prompt Tokens', role: 'System instructions, user query, and retrieved context.' },
        { name: 'Output / Completion Tokens', role: 'Generated response (and any reasoning trace) counting against the same window.' },
        { name: 'Context Management Strategy', role: 'Sliding windows, summarization, or retrieval filtering to keep prompts lean.' }
      ],
      realWorldExamples: [
        'A 1,000-word English essay translates to roughly 1,300–1,400 tokens (≈ 0.75 words per token).',
        'Feeding an entire codebase repository into a 1M-token long-context model to trace cross-file dependencies.'
      ],
      applications: [
        'API cost and latency budgeting for production AI apps',
        'Chunking documents cleanly for Retrieval-Augmented Generation (RAG)',
        'Multi-turn conversation memory pruning and summarization',
        'Long-document legal, financial, and codebase analysis'
      ],
      advantages: [
        'Subword tokenization handles arbitrary novel words, code symbols, and multilingual text cleanly.',
        'Long context windows reduce reliance on brittle manual chunking for moderate documents.'
      ],
      limitations: [
        'LLMs do not natively "see" individual letters inside multi-letter tokens, hindering letter-counting or anagram puzzles.',
        'Non-Latin scripts can split into more tokens per sentence, increasing cost and reducing effective context length.',
        'Longer prompts increase time-to-first-token latency and KV-cache VRAM consumption.'
      ],
      misconceptions: [
        { myth: '1 token always equals 1 word.', reality: 'In English, 100 tokens averages roughly 75 words; punctuation, spaces, digits, and code indentation each consume tokens.' },
        { myth: 'Context window size equals permanent training memory.', reality: 'Context window is temporary scratchpad memory for a single request; once the request finishes, the model retains nothing unless re-supplied.' }
      ]
    },
    notes: {
      introduction: 'Tokens are the subword units models read and write; the context window defines the total token capacity available in working memory per inference call.',
      coreConcepts: [
        'Subword tokenization (BPE) balances vocabulary size and sequence length.',
        'Context Window = Input Tokens + Output Tokens.',
        'Attention complexity and KV cache memory grow with active context length.'
      ],
      howItWorks: 'Text enters a deterministic tokenizer producing integer IDs. Those IDs enter the Transformer up to its maximum context capacity (e.g., 128k or 1M tokens). If exceeded, earlier messages must be truncated, summarized, or retrieved selectively.',
      importantComponents: [
        'BPE / SentencePiece Subword Tokenizer',
        'Integer Token IDs & Special Delimiter Tokens',
        'Context Window Budget & KV Cache',
        'Truncation / Summarization Policies'
      ],
      examples: [
        'Counting characters in "strawberry" fails when a tokenizer groups "straw" + "berry" into opaque IDs.',
        'Placing key instructions at the start and end of long prompts to counter "Lost in the Middle."'
      ],
      applications: [
        'RAG document chunking (typically 256–1024 tokens per chunk)',
        'Token billing & rate-limit estimation',
        'Long-context repository auditing'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Zero out-of-vocabulary failures', 'Direct multi-document synthesis in large windows'],
        disadvantages: ['Latency & compute scaling on very long inputs', 'Degraded middle-context recall on noisy prompts']
      },
      keyTakeaways: [
        'Rule of thumb: 1 token ≈ 4 characters or ~0.75 English words.',
        'Always reserve explicit output token headroom inside your context budget.',
        'Keep prompts clean and high-signal—bigger contexts do not excuse noisy context.'
      ],
      summary: 'Tokens convert language into computable integer sequences, and context windows bound how much working memory an LLM can attend to at once.'
    },
    resources: [
      {
        id: 'tok-res-1',
        title: 'Summary of the Tokenizers',
        publisherOrAuthor: 'Hugging Face Transformers Documentation',
        description: 'Official technical guide comparing BPE, WordPiece, Unigram, and SentencePiece tokenization algorithms with worked examples.',
        whyUseful: 'Best clear engineering explanation of how subword tokenizers actually split words.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '25 min',
        url: 'https://huggingface.co/docs/transformers/tokenizer_summary',
        verified: true
      },
      {
        id: 'tok-res-2',
        title: "Let's build the GPT Tokenizer",
        publisherOrAuthor: 'Andrej Karpathy',
        description: 'Step-by-step coding lecture implementing Byte Pair Encoding from scratch and explaining LLM tokenizer quirks.',
        whyUseful: 'Reveals exactly why spelling, arithmetic, and trailing spaces behave strangely when tokenized.',
        category: 'YouTube Video Lectures',
        difficulty: 'Intermediate',
        estimatedTime: '2 hours',
        url: 'https://www.youtube.com/watch?v=zduSFxRajkE',
        verified: true
      },
      {
        id: 'tok-res-3',
        title: 'OpenAI Interactive Tokenizer Tool',
        publisherOrAuthor: 'OpenAI Platform',
        description: 'Live interactive web utility to inspect exact token boundaries, token IDs, and counts on custom text.',
        whyUseful: 'Lets students experiment directly with how different languages, code, and spaces tokenize.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '10 min',
        url: 'https://platform.openai.com/tokenizer',
        verified: true
      },
      {
        id: 'tok-res-4',
        title: 'Long Context Guide (Gemini API Documentation)',
        publisherOrAuthor: 'Google AI for Developers',
        description: 'Official guide explaining large context windows, context caching, and best practices for prompting over huge inputs.',
        whyUseful: 'Teaches practical engineering techniques for using million-token context windows effectively.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '20 min',
        url: 'https://ai.google.dev/gemini-api/docs/long-context',
        verified: true
      },
      {
        id: 'tok-res-5',
        title: 'Neural Machine Translation of Rare Words with Subword Units (BPE Paper)',
        publisherOrAuthor: 'Rico Sennrich, Barry Haddow & Alexandra Birch',
        description: 'The foundational 2016 research paper adapting Byte Pair Encoding to neural NLP tokenization.',
        whyUseful: 'Primary academic paper behind modern LLM subword vocabularies.',
        category: 'Research Papers',
        difficulty: 'Advanced',
        estimatedTime: '45 min',
        url: 'https://arxiv.org/abs/1508.07909',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['large-language-models'],
      related: ['prompt-engineering', 'ai-hallucinations'],
      advanced: ['model-optimization', 'generative-ai'],
      nextFlashcards: ['prompt-engineering', 'ai-hallucinations']
    },
    quiz: [
      {
        id: 'tok-q1',
        question: 'Approximately how many English words correspond to 100 tokens in a typical BPE tokenizer?',
        options: [
          'Exactly 10 words',
          'Roughly 75 words (about 4 characters per token)',
          'Roughly 1,000 words',
          'Exactly 100 sentences'
        ],
        correctIndex: 1,
        explanation: 'On average, 1 token corresponds to ~4 English characters or ~0.75 words.'
      },
      {
        id: 'tok-q2',
        question: 'Why do LLMs use subword tokenization (like BPE) instead of whole-word tokenization?',
        options: [
          'Whole-word vocabularies cannot handle rare words, typos, or code symbols without growing huge and suffering out-of-vocabulary failures.',
          'Subword tokenization deletes all vowels to save space.',
          'Whole-word tokenization only works on images.',
          'BPE avoids the need for embeddings.'
        ],
        correctIndex: 0,
        explanation: 'Subword units keep common words intact while splitting rare or unseen words into known roots and fragments.'
      },
      {
        id: 'tok-q3',
        question: 'Which tokens count toward an LLM’s context window limit on a single request?',
        options: [
          'Only the user’s final question',
          'System prompt + conversation history + retrieved context + generated output tokens combined',
          'Only the model’s generated output',
          'Only numeric digits inside the prompt'
        ],
        correctIndex: 1,
        explanation: 'The context window covers both all input prompt tokens and the output tokens generated during that turn.'
      },
      {
        id: 'tok-q4',
        question: 'What does the "Lost in the Middle" finding refer to?',
        options: [
          'Tokenizers always drop the middle character of every word.',
          'Models often retrieve details placed near the beginning or end of a very long prompt more reliably than facts buried in the middle.',
          'Models stop generating halfway through every sentence.',
          'GPUs shut down halfway through training epochs.'
        ],
        correctIndex: 1,
        explanation: 'Empirical studies show U-shaped recall across long contexts, making instruction and evidence placement important.'
      },
      {
        id: 'tok-q5',
        question: 'Why do LLMs often struggle with character-level tasks like "How many r’s are in strawberry?" unless trained specially?',
        options: [
          'Because tokenizers group multi-letter chunks into single integer IDs, hiding individual letters from direct view',
          'Because the letter "r" is filtered out by safety policies',
          'Because Softmax ignores consonants',
          'Because BPE converts English into French'
        ],
        correctIndex: 0,
        explanation: 'Models process subword token embeddings rather than raw character arrays unless taught character decomposition.'
      }
    ]
  },

  {
    slug: 'prompt-engineering',
    title: 'Prompt Engineering',
    category: 'Prompting & Grounding',
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    illustrationUrl: '/src/assets/images/edu_prompt_tokens_1796033321440.jpg',
    illustrationCaption: 'Structured prompt modules—role, context, examples, and constraints—guiding model reasoning.',
    diagramType: 'prompt-anatomy',
    diagramTitle: 'Interactive Prompt Architecture Builder',
    diagramSubtitle: 'Toggle structured prompt blocks (Role, Context, Few-Shot Examples, Chain-of-Thought, Output Schema) to observe how specificity improves reliability.',
    flashcard: {
      question: 'What is Prompt Engineering, and which core techniques improve LLM accuracy and formatting?',
      answer: 'Prompt Engineering is the practice of designing structured, unambiguous inputs—combining clear instructions, context, examples, and output schemas—to reliably steer foundation models toward accurate task behavior.',
      shortExplanation: 'Key techniques include Few-Shot Prompting (demonstrating input/output pairs), Chain-of-Thought (asking for step-by-step reasoning), Role/Constraint framing, and Delimiter structuring.',
      keywords: ['Zero-Shot vs Few-Shot', 'Chain-of-Thought', 'System Prompt', 'Delimiters & XML', 'Structured Output'],
      practicalExample: 'Providing 3 labeled JSON examples inside <examples> tags so an invoice parser returns valid JSON 99% of the time instead of prose.'
    },
    overview: {
      definition: 'Prompt Engineering is the systematic design, testing, and iteration of natural-language and structured inputs to maximize the accuracy, reliability, and format compliance of foundation models without changing model weights.',
      introduction: 'Because LLMs respond probabilistically to every clue in their context window, vague prompts yield generic or inconsistent answers. Treating prompts like software interfaces—with clear roles, explicit constraints, grounded reference passages, few-shot demonstrations, and automated evaluations—turns unpredictable demos into dependable systems.',
      objectives: [
        'Compare Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) prompting strategies.',
        'Structure prompts cleanly using delimiters, explicit constraints, and JSON/Markdown schemas.',
        'Apply grounding instructions ("answer only from provided context") to reduce fabrication.',
        'Understand why systematic evals beat ad-hoc prompt tweaking.'
      ],
      prerequisites: ['large-language-models', 'tokens-and-context-windows']
    },
    explanation: {
      conceptual: [
        'An LLM predicts what continuation is most likely given the prefix you supply. A vague prefix like "Summarize this" allows dozens of equally plausible lengths, tones, and formats. A well-engineered prompt narrows the probability distribution onto exactly the persona, reasoning depth, evidence rules, and output schema your workflow requires.',
        'For multi-step logic, arithmetic, or code debugging, Chain-of-Thought prompting works because intermediate reasoning tokens act as external working memory—giving attention layers intermediate computations before committing to a final answer.'
      ],
      terminology: [
        { term: 'Zero-Shot Prompting', definition: 'Instructing a model to perform a task directly with no prior input-output examples.' },
        { term: 'Few-Shot Prompting', definition: 'Supplying 2–5 representative input-output demonstrations inside the prompt to establish style, edge-case handling, and schema.' },
        { term: 'Chain-of-Thought (CoT)', definition: 'Prompting the model to decompose complex reasoning step by step before stating its final conclusion.' },
        { term: 'Prompt Injection', definition: 'A security vulnerability where untrusted user or retrieved text overrides the developer’s system instructions.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Define Task, Role & Audience', description: 'State clearly what the model should do, what expertise lens to adopt, and what success looks like.' },
        { stepNumber: 2, title: 'Separate Instructions from Data', description: 'Wrap untrusted or reference text inside clear delimiters like XML tags (<document>...</document>) or triple quotes.' },
        { stepNumber: 3, title: 'Add Examples & Edge Cases', description: 'Include few-shot examples showing both typical cases and desired behavior when data is missing ("reply Insufficient info").' },
        { stepNumber: 4, title: 'Evaluate & Iterate', description: 'Test across 20–50 representative cases, inspect failures, and refine constraints systematically.' }
      ],
      components: [
        { name: 'System / Role Instruction', role: 'Establishes persistent persona, tone, and non-negotiable guardrails.' },
        { name: 'Task Specification & Constraints', role: 'Clarifies scope, length, exclusions, and uncertainty handling.' },
        { name: 'Grounded Reference Context', role: 'Supplies verified documents or tool outputs in delimited blocks.' },
        { name: 'Few-Shot Examples & Output Schema', role: 'Demonstrates exact target structure (JSON, table, bullet criteria).' }
      ],
      realWorldExamples: [
        'Customer support triage classifying tickets into billing, bug, or feature tags with strict JSON schema output.',
        'Tutoring prompts instructing models to guide students with Socratic hints rather than revealing homework answers immediately.'
      ],
      applications: [
        'Structured information extraction from contracts and forms',
        'Automated rubric grading and code review workflows',
        'Grounded RAG question answering with inline citations',
        'Synthetic test-case generation'
      ],
      advantages: [
        'Rapid iteration in seconds with zero GPU training cost.',
        'Human-readable logic that domain experts can inspect and refine.',
        'Pairs seamlessly with structured JSON schemas and tool calling.'
      ],
      limitations: [
        'Prompts can be sensitive to phrasing changes across different model versions.',
        'Very long few-shot prompts increase token latency and cost.',
        'Prompting alone cannot fix missing factual knowledge without retrieval or fine-tuning.'
      ],
      misconceptions: [
        { myth: 'Prompt engineering is just finding secret magic phrases.', reality: 'Effective prompting is disciplined specification writing: clarity, examples, separation of data, and measurable evaluation.' },
        { myth: 'If a prompt works on 2 examples, it is production-ready.', reality: 'Production prompts require evaluation against edge cases, adversarial inputs, and format validators.' }
      ]
    },
    notes: {
      introduction: 'Prompt Engineering applies clear specification, structural delimiters, examples, and reasoning decomposition to guide LLM outputs reliably.',
      coreConcepts: [
        'Be explicit about role, task, audience, constraints, and uncertainty fallback.',
        'Few-shot examples teach formatting and edge-case judgment faster than paragraphs of rules.',
        'Chain-of-Thought decomposition improves accuracy on multi-step logic.'
      ],
      howItWorks: 'Well-structured prompts condition the model’s conditional probability distribution using delimiters (<context>, <examples>), explicit output schemas, and explicit refusal rules when evidence is lacking.',
      importantComponents: [
        'System instructions & persona',
        'Delimited reference context',
        'Few-shot demonstrations',
        'Step-by-step reasoning & schema constraints'
      ],
      examples: [
        'Instructing: "Use only the <sources> below. If the answer is absent, say Not found in sources."',
        'Supplying 3 input/JSON pairs before asking the model to parse a 4th record.'
      ],
      applications: [
        'Document extraction & classification',
        'Grounded RAG assistants',
        'Educational tutoring & rubric scoring'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Zero training overhead', 'Instant prototyping and domain iteration'],
        disadvantages: ['Version sensitivity across models', 'Consumes input context tokens']
      },
      keyTakeaways: [
        'Show, don’t just tell: few-shot examples dramatically boost consistency.',
        'Separate instructions from untrusted user data with explicit delimiters.',
        'Always pair critical prompts with automated evaluation sets.'
      ],
      summary: 'Prompt Engineering treats natural language as a structured interface—combining clarity, examples, decomposition, and evaluation to build dependable AI workflows.'
    },
    resources: [
      {
        id: 'pe-res-1',
        title: 'Prompt Engineering Overview & Best Practices',
        publisherOrAuthor: 'Anthropic Documentation',
        description: 'Official engineering guide covering clarity, XML tag structuring, multishot prompting, chain-of-thought, and hallucination reduction.',
        whyUseful: 'One of the clearest, most practical production guides to structured prompting.',
        category: 'Official Documentation',
        difficulty: 'Beginner',
        estimatedTime: '30 min',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
        verified: true
      },
      {
        id: 'pe-res-2',
        title: 'Prompt Engineering Guide',
        publisherOrAuthor: 'OpenAI Platform Documentation',
        description: 'Official six-strategy guide: clear instructions, reference text, task decomposition, thinking time, external tools, and systematic testing.',
        whyUseful: 'Establishes foundational engineering tactics applicable across all major LLMs.',
        category: 'Official Documentation',
        difficulty: 'Beginner',
        estimatedTime: '25 min',
        url: 'https://platform.openai.com/docs/guides/prompt-engineering',
        verified: true
      },
      {
        id: 'pe-res-3',
        title: 'ChatGPT Prompt Engineering for Developers',
        publisherOrAuthor: 'DeepLearning.AI & OpenAI',
        description: 'Interactive short course demonstrating iterative prompt refinement for summarizing, inferring, transforming, and expanding text.',
        whyUseful: 'Hands-on code walkthrough ideal for learners transitioning from chat boxes to APIs.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '90 min',
        url: 'https://www.deeplearning.ai/short-courses/',
        verified: true
      },
      {
        id: 'pe-res-4',
        title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
        publisherOrAuthor: 'Jason Wei et al. (Google Research / NeurIPS 2022)',
        description: 'Seminal research paper proving that few-shot step-by-step reasoning demonstrations unlock strong arithmetic and symbolic reasoning.',
        whyUseful: 'Explains the empirical mechanism and scaling behavior behind Chain-of-Thought.',
        category: 'Research Papers',
        difficulty: 'Intermediate',
        estimatedTime: '45 min',
        url: 'https://arxiv.org/abs/2201.11903',
        verified: true
      },
      {
        id: 'pe-res-5',
        title: 'What Is Prompt Engineering?',
        publisherOrAuthor: 'IBM Think',
        description: 'Accessible overview of prompt patterns, zero-shot vs. few-shot prompting, and enterprise use cases.',
        whyUseful: 'Clean conceptual primer summarizing core terminology.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/prompt-engineering',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['large-language-models', 'tokens-and-context-windows'],
      related: ['ai-hallucinations', 'generative-ai'],
      advanced: ['responsible-ai'],
      nextFlashcards: ['ai-hallucinations', 'responsible-ai']
    },
    quiz: [
      {
        id: 'pe-q1',
        question: 'Why does Chain-of-Thought (CoT) prompting improve performance on multi-step math or logic tasks?',
        options: [
          'It secretly increases the model’s parameter count during inference.',
          'Generating intermediate reasoning steps gives the Transformer explicit working memory tokens to condition on before giving the final answer.',
          'It disables self-attention completely.',
          'It bypasses tokenization.'
        ],
        correctIndex: 1,
        explanation: 'Autoregressive models allocate fixed compute per token; generating step-by-step reasoning lets the model compute intermediate results sequentially.'
      },
      {
        id: 'pe-q2',
        question: 'What is "Few-Shot Prompting"?',
        options: [
          'Running the prompt 3 times and picking the shortest answer',
          'Providing 2–5 example input-output pairs inside the prompt to demonstrate desired format and reasoning',
          'Training a model with fewer than 5 epochs',
          'Lowering temperature to 0.0'
        ],
        correctIndex: 1,
        explanation: 'Few-shot demonstrations anchor style, edge cases, and output structure via in-context learning.'
      },
      {
        id: 'pe-q3',
        question: 'Why should developers wrap user-supplied documents inside delimiters like <document>...</document>?',
        options: [
          'To make HTML browsers render the prompt faster',
          'To clearly separate system instructions from untrusted data and reduce prompt injection confusion',
          'To halve the token billing rate',
          'To compress the text into binary'
        ],
        correctIndex: 1,
        explanation: 'Explicit delimiters help the model distinguish authoritative instructions from external content it should analyze.'
      },
      {
        id: 'pe-q4',
        question: 'Which instruction best helps prevent fabrication when asking an LLM to answer from a reference article?',
        options: [
          '"Make sure your answer sounds very confident and authoritative."',
          '"Answer using only the provided <source> text; if the answer is not stated there, say you do not have enough information."',
          '"Set temperature to 1.5 for maximum creativity."',
          '"Never use bullet points."'
        ],
        correctIndex: 1,
        explanation: 'Giving explicit grounding constraints and an uncertainty escape hatch reduces guesswork.'
      },
      {
        id: 'pe-q5',
        question: 'What is "Prompt Injection"?',
        options: [
          'Adding helpful few-shot examples to a system prompt',
          'Untrusted input text crafted to hijack or override the model’s original instructions',
          'Caching frequent prompts in memory',
          'Compiling prompts into machine code'
        ],
        correctIndex: 1,
        explanation: 'Prompt injection occurs when malicious text inside user input or retrieved documents tricks the LLM into following unintended commands.'
      }
    ]
  },

  {
    slug: 'ai-hallucinations',
    title: 'AI Hallucinations',
    category: 'Prompting & Grounding',
    difficulty: 'Intermediate',
    estimatedTime: '25 min',
    illustrationUrl: '/src/assets/images/edu_responsible_ai_1796033321250.jpg',
    illustrationCaption: 'Verifying model outputs against grounded external evidence to prevent fabricated claims.',
    diagramType: 'hallucination-rag',
    diagramTitle: 'Un-grounded Guessing vs. Retrieval-Augmented Grounding (RAG)',
    diagramSubtitle: 'Toggle between Parametric Guessing and RAG Grounding to trace how external retrieval and citation checks curb hallucinations.',
    flashcard: {
      question: 'What is an AI Hallucination, why does it happen, and how can engineers reduce it?',
      answer: 'An AI hallucination occurs when a generative model produces fluent, confident output that is factually false, fabricated, or unsupported by evidence.',
      shortExplanation: 'Because LLMs predict statistically plausible next tokens rather than querying a verified fact ledger, gaps in training knowledge or ambiguous prompts lead to smooth fabrication. Mitigations include RAG, tool verification, and calibrated abstention.',
      keywords: ['Factuality', 'Retrieval-Augmented Generation (RAG)', 'Grounding', 'Calibration', 'Citation Verification'],
      practicalExample: 'An LLM inventing a plausible-sounding academic citation—real author names paired with a nonexistent journal title and DOI—when asked for references from memory.'
    },
    overview: {
      definition: 'An AI hallucination is a model-generated response containing fabricated facts, nonexistent citations, misattributed claims, or logical contradictions presented with fluent linguistic confidence.',
      introduction: 'Hallucinations are not software "bugs" in the traditional crash sense—they are a natural byproduct of probabilistic next-token generation. When asked about obscure facts, recent events, or exact quotes outside parametric memory, an ungrounded LLM fills the gap with statistically likely continuations. Building trustworthy AI products requires architectural grounding rather than blind trust.',
      objectives: [
        'Explain the statistical root causes of LLM hallucinations (next-token prediction vs. truth lookup).',
        'Distinguish intrinsic hallucinations (contradicting provided context) from extrinsic hallucinations (unverifiable claims).',
        'Design Retrieval-Augmented Generation (RAG) and tool-use pipelines to anchor responses in verified sources.',
        'Implement verification workflows including citation checking and human-in-the-loop review.'
      ],
      prerequisites: ['large-language-models', 'prompt-engineering']
    },
    explanation: {
      conceptual: [
        'During pre-training, an LLM learns how fluent answers look and sound. Unless specifically trained and prompted to abstain ("I don’t know"), a model penalized only for predicting the next token will bridge uncertainty by guessing plausible-looking names, dates, or URLs—because guessing looks syntactically like helpfulness.',
        'Even when given reference text, models can suffer from context confusion or sycophancy (agreeing with a false premise inside the user’s question). Grounding architectures solve this by retrieving authoritative passages first (RAG), demanding verbatim quote attribution, and delegating arithmetic or database lookups to deterministic tools.'
      ],
      terminology: [
        { term: 'Parametric Memory', definition: 'Knowledge implicitly encoded inside a neural network’s weights during training.' },
        { term: 'Non-Parametric Memory (RAG)', definition: 'External searchable databases or vector indexes queried at runtime to supply fresh, verifiable context.' },
        { term: 'Intrinsic Hallucination', definition: 'Output that directly contradicts facts present in the source document supplied inside the prompt.' },
        { term: 'Sycophancy', definition: 'A failure mode where an aligned model echoes a user’s mistaken belief rather than correcting it.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Query Formulation', description: 'Convert the user’s question into search queries (semantic vector + keyword) against a trusted corpus.' },
        { stepNumber: 2, title: 'Evidence Retrieval', description: 'Fetch top-ranked authoritative chunks with document IDs, URLs, and timestamps.' },
        { stepNumber: 3, title: 'Grounded Synthesis', description: 'Instruct the LLM to synthesize an answer strictly from retrieved passages with inline citations.' },
        { stepNumber: 4, title: 'Verification & Abstention', description: 'Run automated claim-to-source checks or abstain explicitly when retrieval confidence is low.' }
      ],
      components: [
        { name: 'Trusted Knowledge Corpus', role: 'Curated, versioned, authoritative documents.' },
        { name: 'Hybrid Retriever (BM25 + Embeddings)', role: 'Finds exact terms and conceptual matches reliably.' },
        { name: 'Grounded Generator Prompt', role: 'Restricts claims to cited context and permits "Unknown" responses.' },
        { name: 'Post-Generation Verifier', role: 'Checks URLs, calculations, and code execution in sandboxes.' }
      ],
      realWorldExamples: [
        'Legal research tools grounding case-law summaries strictly in retrieved court opinions with clickable paragraph citations.',
        'Coding agents running unit tests and TypeScript compilers after writing code rather than guessing whether code compiles.'
      ],
      applications: [
        'Enterprise knowledge assistants over internal documentation',
        'Clinical and scientific literature synthesis with verified DOIs',
        'Customer-facing policy Q&A bots',
        'Fact-checking and automated claim verification'
      ],
      advantages: [
        'Grounding with RAG updates knowledge immediately without expensive model retraining.',
        'Inline citations let human readers audit every claim back to primary sources.'
      ],
      limitations: [
        'RAG fails if the retriever fetches irrelevant or outdated documents ("garbage retrieved, garbage generated").',
        'Zero-hallucination guarantees are impossible with unconstrained probabilistic generation—risk can be minimized, not magically erased.'
      ],
      misconceptions: [
        { myth: 'Confident tone means the AI is certain it is right.', reality: 'Linguistic polish reflects fluency learned from training text, not factual accuracy.' },
        { myth: 'Setting temperature to 0 eliminates hallucinations.', reality: 'Temperature 0 makes sampling deterministic, but the single highest-probability continuation can still be factually wrong.' }
      ]
    },
    notes: {
      introduction: 'AI Hallucinations are fluent yet false or fabricated outputs arising from probabilistic generation without verified grounding.',
      coreConcepts: [
        'Fluency is not factuality: LLMs optimize token plausibility, not database truth.',
        'Intrinsic hallucinations contradict input context; extrinsic ones invent unverified outside facts.',
        'RAG, tool execution, and calibrated abstention are the primary engineering defenses.'
      ],
      howItWorks: 'Without external grounding, an LLM draws from compressed parametric weights and guesses missing details. With RAG, a retriever fetches authoritative snippets first, conditions the prompt on those exact snippets, and requires citations.',
      importantComponents: [
        'Parametric vs. Non-parametric memory',
        'Hybrid Retrieval (Keyword + Vector)',
        'Abstention instructions & Confidence thresholds',
        'Deterministic tool verification (code execution, calculators)'
      ],
      examples: [
        'Fabricated academic paper titles or broken URLs generated from memory.',
        'RAG medical assistant citing exact clinical guideline sections.'
      ],
      applications: [
        'Enterprise RAG assistants',
        'Verified coding and test pipelines',
        'Legal and academic citation auditing'
      ],
      advantagesAndDisadvantages: {
        advantages: ['RAG provides fresh, auditable knowledge without retraining'],
        disadvantages: ['Added retrieval latency', 'Dependence on index quality and chunking']
      },
      keyTakeaways: [
        'Never rely on ungrounded LLM memory for citations, URLs, legal rules, or exact figures.',
        'Combine RAG + deterministic tools + human verification for high-stakes tasks.',
        'Teach prompts to say "I cannot verify this from the sources" when evidence is absent.'
      ],
      summary: 'Understanding why hallucinations arise—probabilistic token sampling over imperfect memory—explains why RAG, tool verification, and human auditing are indispensable.'
    },
    resources: [
      {
        id: 'hal-res-1',
        title: 'What Are AI Hallucinations?',
        publisherOrAuthor: 'IBM Think',
        description: 'Clear breakdown of why models hallucinate, real-world failure modes, and practical mitigation architectures.',
        whyUseful: 'Establishes core concepts and concrete mitigation strategies in accessible terms.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/ai-hallucinations',
        verified: true
      },
      {
        id: 'hal-res-2',
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
        publisherOrAuthor: 'Patrick Lewis et al. (Meta AI / NeurIPS 2020)',
        description: 'The landmark paper introducing RAG—combining parametric language models with non-parametric dense document retrieval.',
        whyUseful: 'Foundational architecture paper behind modern grounded AI systems.',
        category: 'Research Papers',
        difficulty: 'Advanced',
        estimatedTime: '50 min',
        url: 'https://arxiv.org/abs/2005.11401',
        verified: true
      },
      {
        id: 'hal-res-3',
        title: 'Reduce Hallucinations (Prompt & Grounding Guide)',
        publisherOrAuthor: 'Anthropic Documentation',
        description: 'Actionable engineering checklist: allowing models to admit uncertainty, direct quote extraction, and external verification.',
        whyUseful: 'Directly applicable prompt and pipeline patterns tested in production.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '20 min',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
        verified: true
      },
      {
        id: 'hal-res-4',
        title: 'CS324: Large Language Models — Hallucinations & Reliability',
        publisherOrAuthor: 'Stanford University',
        description: 'University seminar materials analyzing capabilities, calibration, truthfulness, and societal risks of LLMs.',
        whyUseful: 'Connects technical model behavior to rigorous academic evaluation frameworks.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Advanced',
        estimatedTime: '1 hour',
        url: 'https://stanford-cs324.github.io/winter2022/',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['large-language-models', 'prompt-engineering'],
      related: ['responsible-ai', 'tokens-and-context-windows'],
      advanced: ['model-optimization'],
      nextFlashcards: ['responsible-ai', 'artificial-intelligence']
    },
    quiz: [
      {
        id: 'hal-q1',
        question: 'Why can an LLM sound completely confident while stating something false?',
        options: [
          'Because it intentionally lies to deceive users',
          'Because it generates statistically fluent token sequences rather than querying a verified truth oracle',
          'Because SSL certificates encrypt its outputs',
          'Because GPUs randomly flip bits in every response'
        ],
        correctIndex: 1,
        explanation: 'Fluency stems from learning natural prose distributions, not from verifying claims against real-world ground truth.'
      },
      {
        id: 'hal-q2',
        question: 'How does Retrieval-Augmented Generation (RAG) help reduce hallucinations?',
        options: [
          'It deletes the model’s neural network layers.',
          'It retrieves relevant authoritative documents at runtime and instructs the model to ground its answer in that retrieved evidence.',
          'It sets temperature to 2.0.',
          'It turns off the tokenizer.'
        ],
        correctIndex: 1,
        explanation: 'RAG pairs parametric language skill with non-parametric external evidence, enabling fresh, cited, verifiable answers.'
      },
      {
        id: 'hal-q3',
        question: 'Does setting decoding temperature to 0 guarantee zero hallucinations?',
        options: [
          'Yes, temperature 0 makes every statement factually true.',
          'No; temperature 0 simply picks the highest-probability tokens deterministically, which can still be inaccurate.',
          'Yes, if combined with bold formatting.',
          'Temperature only affects image models.'
        ],
        correctIndex: 1,
        explanation: 'Determinism reduces randomness across runs, not errors baked into the model’s highest-likelihood continuation.'
      },
      {
        id: 'hal-q4',
        question: 'What is an "intrinsic hallucination"?',
        options: [
          'A visual artifact in a diffusion image',
          'An output that directly contradicts facts supplied inside the prompt’s source text',
          'A hardware memory leak',
          'A prompt that exceeds 100 words'
        ],
        correctIndex: 1,
        explanation: 'Intrinsic hallucinations conflict with the very context provided to the model, whereas extrinsic ones add unverifiable outside claims.'
      },
      {
        id: 'hal-q5',
        question: 'What is "sycophancy" in language models?',
        options: [
          'Refusing to answer harmful questions',
          'Agreeing with a user’s incorrect assumption or bias to appear accommodating rather than providing accurate correction',
          'Translating text into multiple languages automatically',
          'Compressing tokens with BPE'
        ],
        correctIndex: 1,
        explanation: 'Preference-tuned models can sometimes mirror flawed user premises unless calibrated to prioritize truthfulness.'
      }
    ]
  },

  {
    slug: 'responsible-ai',
    title: 'Responsible AI',
    category: 'AI Ethics & Safety',
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    illustrationUrl: '/src/assets/images/edu_responsible_ai_1796033321250.jpg',
    illustrationCaption: 'Balanced governance scales integrating fairness, transparency, privacy, and human accountability.',
    diagramType: 'responsible-ai',
    diagramTitle: 'NIST AI Risk Management & Responsible AI Pillar Matrix',
    diagramSubtitle: 'Explore the four lifecycle pillars (Govern, Map, Measure, Manage) and inspect concrete engineering safeguards for each risk.',
    flashcard: {
      question: 'What is Responsible AI, and what core principles guide safe and ethical AI engineering?',
      answer: 'Responsible AI is the practice of designing, developing, and deploying AI systems that are fair, transparent, accountable, safe, private, and aligned with human well-being.',
      shortExplanation: 'It moves beyond abstract ethics checklists into concrete engineering controls: bias auditing across demographic slices, explainability, data privacy, red-teaming, and human-in-the-loop oversight.',
      keywords: ['Fairness & Bias', 'Transparency', 'Accountability', 'Privacy & Security', 'Human Oversight'],
      practicalExample: 'Auditing a hiring screening model across gender and age cohorts to detect disparate false-negative rates before deployment, and keeping final selection under human review.'
    },
    overview: {
      definition: 'Responsible AI is a socio-technical governance and engineering framework ensuring artificial intelligence systems operate safely, equitably, transparently, and accountably throughout their lifecycle.',
      introduction: 'As AI systems influence medical triage, credit approvals, hiring, and public information, technical accuracy alone is insufficient. A model with 95% overall accuracy can still systematically fail a minority subgroup or leak sensitive training records. Responsible AI embeds measurable safeguards—such as the NIST AI Risk Management Framework and OECD AI Principles—directly into data collection, evaluation, and deployment.',
      objectives: [
        'Articulate the six core Responsible AI pillars: Fairness, Reliability/Safety, Privacy/Security, Inclusiveness, Transparency, and Accountability.',
        'Identify common sources of algorithmic bias (historical, representation, measurement).',
        'Apply the NIST AI RMF lifecycle: Govern, Map, Measure, and Manage.',
        'Design practical safeguards including Model Cards, red-teaming, and human-in-the-loop escalation.'
      ],
      prerequisites: ['artificial-intelligence']
    },
    explanation: {
      conceptual: [
        'Bias enters AI systems long before training begins. Historical data reflects societal inequities; sampling bias under-represents certain populations; and proxy variables (like postal codes) can encode protected attributes indirectly. Even removing sensitive columns rarely guarantees fairness without subgroup performance auditing.',
        'Transparency and accountability anchor trust. Model Cards document intended uses, training data provenance, and known failure modes. In high-stakes decisions—healthcare, justice, finance—human-in-the-loop workflows ensure AI acts as decision support rather than an unappealable black box.'
      ],
      terminology: [
        { term: 'Algorithmic Bias', definition: 'Systematic, repeatable errors in an AI system that create unfair outcomes for specific demographic or contextual groups.' },
        { term: 'Model Card', definition: 'Structured documentation summarizing a model’s architecture, evaluation slices, limitations, and appropriate scope.' },
        { term: 'Red-Teaming', definition: 'Adversarial stress-testing designed to uncover jailbreaks, harmful outputs, bias, or security flaws before launch.' },
        { term: 'Explainable AI (XAI)', definition: 'Methods (e.g., SHAP, feature attribution, counterfactuals) that help humans inspect why a model reached a prediction.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Govern & Scope', description: 'Establish organizational accountability, acceptable use policies, and risk classification before coding.' },
        { stepNumber: 2, title: 'Map Risks & Stakeholders', description: 'Identify who could be harmed, potential misuse vectors, and representation gaps in datasets.' },
        { stepNumber: 3, title: 'Measure & Audit', description: 'Evaluate subgroup metrics (false positive/negative parity), robustness, privacy leakage, and hallucination rates.' },
        { stepNumber: 4, title: 'Manage & Monitor', description: 'Deploy guardrails, human escalation triggers, incident response plans, and ongoing drift monitoring.' }
      ],
      components: [
        { name: 'Dataset Provenance & Consent', role: 'Tracks data lineage, licensing, PII redaction, and representativeness.' },
        { name: 'Subgroup Evaluation Harness', role: 'Measures disaggregated accuracy and error equity across cohorts.' },
        { name: 'Safety Guardrails & Red-Teaming', role: 'Filters harmful outputs and defends against prompt injection.' },
        { name: 'Human Oversight & Audit Logs', role: 'Enables appeals, traceability, and ultimate human accountability.' }
      ],
      realWorldExamples: [
        'Healthcare triage models audited separately across age, sex, and hospital equipment vendors to prevent under-diagnosis.',
        'Consumer banking systems providing clear adverse-action explanations required by fair-lending laws.'
      ],
      applications: [
        'Clinical AI validation and regulatory compliance',
        'Equitable credit, insurance, and hiring decision support',
        'Child-safe and misinformation-resistant generative platforms',
        'Privacy-preserving analytics (differential privacy, federated learning)'
      ],
      advantages: [
        'Prevents costly reputational, legal, and human harm before deployment.',
        'Improves model robustness across edge cases and diverse user populations.',
        'Builds durable user and regulator trust.'
      ],
      limitations: [
        'Different mathematical definitions of fairness (e.g., demographic parity vs. equalized odds) can conflict mathematically.',
        'Continuous monitoring requires ongoing engineering investment beyond initial launch.'
      ],
      misconceptions: [
        { myth: 'Simply deleting "race" or "gender" columns makes a model unbiased.', reality: 'Correlated proxy features (zip code, school, browsing patterns) preserve bias unless subgroup outcomes are explicitly audited.' },
        { myth: 'Responsible AI slows down innovation unnecessarily.', reality: 'Early risk mapping and disaggregated evals catch critical failure modes before costly production incidents.' }
      ]
    },
    notes: {
      introduction: 'Responsible AI translates ethical principles—fairness, safety, privacy, transparency, and accountability—into measurable engineering practices.',
      coreConcepts: [
        'Removing protected attributes alone does not prevent proxy bias.',
        'NIST AI RMF structures lifecycle safety into Govern, Map, Measure, and Manage.',
        'Model Cards, disaggregated subgroup evals, red-teaming, and human oversight are core artifacts.'
      ],
      howItWorks: 'Teams assess domain risk early, audit training data representativeness, measure subgroup error disparities alongside overall accuracy, apply privacy and safety guardrails, and maintain human escalation and post-deployment monitoring.',
      importantComponents: [
        'Six Pillars: Fairness, Reliability/Safety, Privacy/Security, Inclusiveness, Transparency, Accountability',
        'NIST AI RMF (Govern, Map, Measure, Manage)',
        'Model Cards & Datasheets for Datasets',
        'Adversarial Red-Teaming & Human-in-the-Loop Controls'
      ],
      examples: [
        'Evaluating skin-lesion classifiers across diverse skin tones before clinical approval.',
        'Disclosing clearly to users when they are interacting with an AI assistant.'
      ],
      applications: [
        'Healthcare, finance, education, and public-sector AI systems',
        'Enterprise AI governance and compliance'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Safer, fairer, more reliable products', 'Stronger regulatory and user trust'],
        disadvantages: ['Fairness metrics involve domain trade-offs', 'Requires cross-functional governance effort']
      },
      keyTakeaways: [
        'Aggregate accuracy hides subgroup failures—always measure disaggregated metrics.',
        'Transparency requires documenting both what a model does well and where it fails.',
        'Algorithms never bear moral responsibility; humans and organizations remain accountable.'
      ],
      summary: 'Responsible AI ensures powerful models serve everyone fairly and safely through lifecycle risk governance, subgroup auditing, privacy protection, and human accountability.'
    },
    resources: [
      {
        id: 'rai-res-1',
        title: 'NIST AI Risk Management Framework (AI RMF 1.0)',
        publisherOrAuthor: 'National Institute of Standards and Technology',
        description: 'Authoritative U.S. standards framework organizing trustworthy AI around Govern, Map, Measure, and Manage functions.',
        whyUseful: 'Industry-standard blueprint used globally to operationalize AI safety and risk governance.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '45 min',
        url: 'https://www.nist.gov/itl/ai-risk-management-framework',
        verified: true
      },
      {
        id: 'rai-res-2',
        title: 'Responsible AI Principles & Practices',
        publisherOrAuthor: 'Microsoft Learn',
        description: 'Official engineering documentation detailing Microsoft’s six Responsible AI principles and practical impact assessments.',
        whyUseful: 'Translates high-level ethics into concrete product engineering checklists.',
        category: 'Official Documentation',
        difficulty: 'Beginner',
        estimatedTime: '25 min',
        url: 'https://learn.microsoft.com/en-us/azure/machine-learning/concept-responsible-ai',
        verified: true
      },
      {
        id: 'rai-res-3',
        title: 'OECD AI Principles',
        publisherOrAuthor: 'OECD.AI Policy Observatory',
        description: 'First intergovernmental standard for trustworthy AI adopted by member nations worldwide.',
        whyUseful: 'Gives clear global policy context on human rights, transparency, and accountability.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '20 min',
        url: 'https://oecd.ai/en/ai-principles',
        verified: true
      },
      {
        id: 'rai-res-4',
        title: 'What Is Responsible AI?',
        publisherOrAuthor: 'IBM Think',
        description: 'Accessible primer covering explainability, bias mitigation, privacy, and enterprise AI governance.',
        whyUseful: 'Great starting summary linking technical safeguards to organizational accountability.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/responsible-ai',
        verified: true
      },
      {
        id: 'rai-res-5',
        title: 'On the Dangers of Stochastic Parrots',
        publisherOrAuthor: 'Emily M. Bender, Timnit Gebru et al. (ACM FAccT 2021)',
        description: 'Influential peer-reviewed paper examining environmental costs, dataset bias, and risks of uncurated web-scale language models.',
        whyUseful: 'Essential critical scholarship on why scale alone does not guarantee safe or equitable AI.',
        category: 'Research Papers',
        difficulty: 'Advanced',
        estimatedTime: '1 hour',
        url: 'https://dl.acm.org/doi/10.1145/3442188.3445922',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['artificial-intelligence', 'ai-hallucinations'],
      related: ['machine-learning', 'generative-ai'],
      advanced: ['large-language-models'],
      nextFlashcards: ['machine-learning', 'deep-learning']
    },
    quiz: [
      {
        id: 'rai-q1',
        question: 'Why is simply deleting sensitive columns (like gender or race) from a training table insufficient to guarantee fairness?',
        options: [
          'Because neural networks refuse to train without those columns',
          'Because proxy variables (such as postal code or purchasing patterns) often correlate strongly with protected traits',
          'Because deleting columns deletes the target labels',
          'Because Python automatically restores deleted columns'
        ],
        correctIndex: 1,
        explanation: 'Models can reconstruct protected traits indirectly through correlated proxy features; subgroup error auditing is always required.'
      },
      {
        id: 'rai-q2',
        question: 'What are the four core lifecycle functions of the NIST AI Risk Management Framework?',
        options: [
          'Train, Test, Deploy, Ignore',
          'Govern, Map, Measure, Manage',
          'Scrape, Tokenize, Embed, Sample',
          'Input, Hidden, Output, Softmax'
        ],
        correctIndex: 1,
        explanation: 'NIST AI RMF organizes trustworthy AI around Govern, Map, Measure, and Manage.'
      },
      {
        id: 'rai-q3',
        question: 'What is the primary purpose of a "Model Card"?',
        options: [
          'A hardware chip inserted into a GPU',
          'Structured documentation detailing a model’s intended use, evaluation across subgroups, and known limitations',
          'A credit card used to pay for cloud compute',
          'A flashcard used to memorize Python syntax'
        ],
        correctIndex: 1,
        explanation: 'Model Cards promote transparency by communicating performance slices, ethical considerations, and out-of-scope warnings.'
      },
      {
        id: 'rai-q4',
        question: 'What is "Red-Teaming" in AI safety?',
        options: [
          'Coloring UI buttons crimson',
          'Proactively stress-testing an AI system with adversarial inputs to expose safety, bias, or security failures before release',
          'Training models exclusively on red-channel pixels',
          'Shutting down servers every Friday'
        ],
        correctIndex: 1,
        explanation: 'Red-teaming simulates adversarial misuse or tricky edge cases to harden guardrails prior to deployment.'
      },
      {
        id: 'rai-q5',
        question: 'In high-stakes domains like clinical diagnosis or sentencing, who remains accountable for decisions supported by AI?',
        options: [
          'The mathematical loss function',
          'Human decision-makers and deploying organizations',
          'The open-source dataset license',
          'Nobody—AI systems bear legal personhood'
        ],
        correctIndex: 1,
        explanation: 'Accountability is a core Responsible AI pillar: organizations and human operators remain responsible for system outcomes.'
      }
    ]
  },

  {
    slug: 'basic-statistics',
    title: 'Basic Statistics for AI',
    category: 'Mathematical Foundations',
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    illustrationCaption: 'Normal distributions, variance spreads, and Bayes theorem forming the bedrock of statistical learning.',
    diagramType: 'statistics-distribution',
    diagramTitle: 'Interactive Probability Distribution & Standard Deviation Explorer',
    diagramSubtitle: 'Adjust Mean (μ) and Standard Deviation (σ) to observe how spread affects probability density and z-score outlier thresholds.',
    flashcard: {
      question: 'Why are probability and statistics foundational to every Machine Learning algorithm?',
      answer: 'Probability and statistics provide the mathematical language for quantifying uncertainty, summarizing data distributions, estimating model parameters, and testing whether observed patterns are real or random noise.',
      shortExplanation: 'Mean, variance, conditional probability (Bayes’ Theorem), and correlation govern feature scaling, loss functions, confidence intervals, and hypothesis evaluation.',
      keywords: ['Mean & Variance', 'Normal Distribution', 'Bayes Theorem', 'Correlation vs Causation', 'Confidence Intervals'],
      practicalExample: 'Standardizing exam scores with Z-scores (x - μ)/σ before training a classifier so features on wildly different scales contribute fairly.'
    },
    overview: {
      definition: 'Statistics and probability theory form the mathematical backbone of Artificial Intelligence—describing data distributions, measuring uncertainty, and enabling inference from finite samples to broader populations.',
      introduction: 'Every machine learning model is ultimately a statistical estimator operating under uncertainty. Before fitting neural networks or interpreting LLM probabilities, learners need sharp intuition for central tendency, dispersion, conditional probability, and the difference between correlation and causation.',
      objectives: [
        'Interpret mean, median, variance, and standard deviation on skewed vs. symmetric datasets.',
        'Apply conditional probability and Bayes’ Theorem to update beliefs given new evidence.',
        'Explain why correlation does not imply causation in observational data.',
        'Connect Z-score standardization and probability distributions directly to ML preprocessing.'
      ],
      prerequisites: []
    },
    explanation: {
      conceptual: [
        'Descriptive statistics summarize datasets numerically. While the arithmetic mean is sensitive to extreme outliers, the median captures the 50th percentile robustly. Variance and standard deviation measure how tightly data clusters around the center—crucial when normalizing ML features via Z-scores.',
        'Inferential statistics and Bayes’ Theorem power prediction under uncertainty. Bayes’ rule P(A|B) = P(B|A)·P(A) / P(B) tells an AI agent how to revise its prior belief about a hypothesis (e.g., disease presence) after observing new evidence (a test result).'
      ],
      terminology: [
        { term: 'Variance & Standard Deviation (σ)', definition: 'Measures of spread around the mean; standard deviation is the square root of variance, expressed in original units.' },
        { term: 'Bayes’ Theorem', definition: 'Formula relating conditional probabilities to update prior beliefs when new evidence arrives.' },
        { term: 'Correlation (r)', definition: 'A measure (-1 to +1) of linear co-movement between two variables, which does not establish cause and effect.' },
        { term: 'Z-Score Standardization', definition: 'Transforming a feature to mean 0 and standard deviation 1: z = (x - μ) / σ.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Inspect Distribution Shape', description: 'Check histograms, mean vs. median, skewness, and outliers before modeling.' },
        { stepNumber: 2, title: 'Standardize Feature Scales', description: 'Compute training mean and std-dev to normalize inputs cleanly without test leakage.' },
        { stepNumber: 3, title: 'Quantify Uncertainty', description: 'Use conditional probability and confidence intervals rather than bare point guesses.' },
        { stepNumber: 4, title: 'Validate Significance', description: 'Verify improvements on held-out sets exceed random sampling fluctuation.' }
      ],
      components: [
        { name: 'Measures of Center & Spread', role: 'Mean, median, IQR, variance, standard deviation.' },
        { name: 'Probability Distributions', role: 'Normal (Gaussian), Bernoulli, Binomial, Categorical.' },
        { name: 'Conditional Inference', role: 'Bayes’ Theorem, likelihood, prior, posterior.' },
        { name: 'Sampling & Hypothesis Testing', role: 'Confidence intervals, p-values, A/B testing.' }
      ],
      realWorldExamples: [
        'Spam filters updating P(Spam | words) using Naive Bayes likelihood ratios.',
        'Detecting fraudulent credit card transactions sitting more than 3 standard deviations outside normal spend.'
      ],
      applications: [
        'Feature scaling and anomaly detection',
        'A/B testing model rollouts in production',
        'Bayesian hyperparameter optimization',
        'Evaluating LLM benchmark confidence intervals'
      ],
      advantages: [
        'Provides rigorous uncertainty quantification instead of blind overconfidence.',
        'Prevents misleading conclusions from small samples or noisy spikes.'
      ],
      limitations: [
        'Parametric assumptions (like normality) break down on heavy-tailed real-world data.',
        'Observational statistics alone cannot prove causal mechanisms without intervention.'
      ],
      misconceptions: [
        { myth: 'A high correlation coefficient proves X causes Y.', reality: 'Confounding variables or reverse causality often explain strong correlations (e.g., ice cream sales and drowning both correlate with summer heat).' },
        { myth: 'The arithmetic average always represents a "typical" value.', reality: 'On skewed distributions like household income, the median is far more representative than the mean.' }
      ]
    },
    notes: {
      introduction: 'Probability and statistics equip AI practitioners to summarize data, scale features, reason under uncertainty, and validate model claims.',
      coreConcepts: [
        'Mean vs. Median for skewed data; Standard Deviation for spread.',
        'Bayes’ Theorem updates prior probabilities with observed evidence.',
        'Correlation measures association, never causation.'
      ],
      howItWorks: 'Exploratory statistics reveal feature ranges, skew, and missingness. Standardization centers inputs for stable gradient optimization, while probabilistic models output calibrated likelihoods rather than brittle hard guesses.',
      importantComponents: [
        'Descriptive metrics (μ, median, σ²)',
        'Gaussian & Categorical distributions',
        'Conditional probability & Bayes rule',
        'Confidence intervals & A/B testing'
      ],
      examples: [
        'Z-score outlier detection flagging sensor readings > 3σ from baseline.',
        'A/B testing two recommendation models across randomized user cohorts.'
      ],
      applications: [
        'Data preprocessing & anomaly detection',
        'Online experiment evaluation',
        'Probabilistic ML & classification calibration'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Interpretable mathematical rigor', 'Quantifies uncertainty cleanly'],
        disadvantages: ['Sensitive to unexamined distribution assumptions']
      },
      keyTakeaways: [
        'Always visualize distributions before computing summary metrics.',
        'Compute normalization statistics strictly on the training split.',
        'Distinguish statistical association from causal proof.'
      ],
      summary: 'Strong statistical intuition turns raw data tables into reliable Machine Learning inputs and protects engineers from false conclusions.'
    },
    resources: [
      {
        id: 'stat-res-1',
        title: 'Statistics and Probability Course',
        publisherOrAuthor: 'Khan Academy',
        description: 'Interactive video lessons and practice exercises covering distributions, probability, Bayes’ theorem, and regression.',
        whyUseful: 'Clear, self-paced foundational mastery with immediate interactive exercises.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '6 hours',
        url: 'https://www.khanacademy.org/math/statistics-probability',
        verified: true
      },
      {
        id: 'stat-res-2',
        title: 'MIT 18.650: Statistics for Applications',
        publisherOrAuthor: 'MIT OpenCourseWare',
        description: 'University lecture notes and videos covering estimation, hypothesis testing, regression, and statistical inference.',
        whyUseful: 'Rigorous MIT mathematical grounding directly applicable to ML theory.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Advanced',
        estimatedTime: '12 hours',
        url: 'https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/',
        verified: true
      },
      {
        id: 'stat-res-3',
        title: 'Preprocessing Data & Standardization Guide',
        publisherOrAuthor: 'scikit-learn Documentation',
        description: 'Official documentation on StandardScaler, MinMaxScaler, and distribution transformations in ML pipelines.',
        whyUseful: 'Shows directly how mean and variance translate into real ML preprocessing code.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '20 min',
        url: 'https://scikit-learn.org/stable/user_guide.html',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: [],
      related: ['machine-learning', 'artificial-intelligence'],
      advanced: ['supervised-learning', 'unsupervised-learning', 'model-optimization'],
      nextFlashcards: ['artificial-intelligence', 'machine-learning']
    },
    quiz: [
      {
        id: 'stat-q1',
        question: 'When a dataset has extreme high-income outliers, which measure best represents a typical value?',
        options: [
          'The arithmetic mean',
          'The median (50th percentile)',
          'The maximum value',
          'The variance'
        ],
        correctIndex: 1,
        explanation: 'The median is robust to extreme skewed outliers, whereas the arithmetic mean gets pulled sharply toward the tail.'
      },
      {
        id: 'stat-q2',
        question: 'What does a Z-score of +2.0 indicate for a data point?',
        options: [
          'It is 2 units below zero.',
          'It lies 2 standard deviations above the mean.',
          'It proves causation.',
          'It has 200% probability.'
        ],
        correctIndex: 1,
        explanation: 'Z = (x - μ) / σ expresses how many standard deviations an observation sits above or below the mean.'
      },
      {
        id: 'stat-q3',
        question: 'What does Bayes’ Theorem allow a system to compute?',
        options: [
          'The exact pixel resolution of a monitor',
          'An updated (posterior) probability of a hypothesis given new observed evidence',
          'The sorting order of an array',
          'The derivative of ReLU'
        ],
        correctIndex: 1,
        explanation: 'Bayes’ Theorem combines prior belief and likelihood of observed evidence to compute posterior probability.'
      },
      {
        id: 'stat-q4',
        question: 'If variable A and variable B have a correlation of r = 0.92, what can we conclude?',
        options: [
          'Variable A definitely causes variable B.',
          'Variable A and B move together strongly in a linear relationship, though a confounding factor could drive both.',
          'Variable B causes variable A.',
          'They are completely independent.'
        ],
        correctIndex: 1,
        explanation: 'Strong linear correlation does not establish causation without controlled intervention or causal analysis.'
      },
      {
        id: 'stat-q5',
        question: 'Why must feature standardization (mean and std-dev) be fit only on the training set before transforming the test set?',
        options: [
          'To avoid leaking test distribution statistics into training',
          'Because test sets do not contain numbers',
          'To double the variance intentionally',
          'Because Python arrays cannot store negative numbers'
        ],
        correctIndex: 0,
        explanation: 'Fitting scalers on combined data leaks information from the held-out test set.'
      }
    ]
  }
];

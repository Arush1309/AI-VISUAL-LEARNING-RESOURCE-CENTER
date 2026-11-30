import { TopicData } from '../types/learning';

export const TOPICS_PART_1: TopicData[] = [
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'AI Foundations',
    difficulty: 'Beginner',
    estimatedTime: '20 min',
    illustrationUrl: '/src/assets/images/edu_ai_foundations_1796033319221.jpg',
    illustrationCaption: 'Symbolic decision trees converging with neural pathways across classical and modern Artificial Intelligence.',
    diagramType: 'ai-hierarchy',
    diagramTitle: 'The AI Ecosystem Hierarchy Explorer',
    diagramSubtitle: 'Click each concentric layer to examine how Artificial Intelligence encompasses Machine Learning, Deep Learning, and Generative AI.',
    flashcard: {
      question: 'What is Artificial Intelligence (AI), and how does Narrow AI differ from General AI?',
      answer: 'Artificial Intelligence is the field of computer science dedicated to building systems that perform tasks typically requiring human intelligence, such as reasoning, perception, and decision-making.',
      shortExplanation: 'Narrow AI excels at a single specific task (like chess or translation), whereas Artificial General Intelligence (AGI) remains a theoretical goal of human-level adaptability across all domains.',
      keywords: ['Intelligent Agent', 'Narrow AI', 'Symbolic Reasoning', 'Generalization', 'Perception'],
      practicalExample: 'A hospital triage system that prioritizes radiology scans for signs of pneumonia operates as Narrow AI trained for medical image screening.'
    },
    overview: {
      definition: 'Artificial Intelligence (AI) is the engineering and science of creating computational agents capable of perceiving their environment, reasoning over knowledge, learning from experience, and acting to achieve defined goals.',
      introduction: 'Coined at the 1956 Dartmouth Conference, AI spans both explicit rule-based reasoning (symbolic AI) and statistical pattern discovery (machine learning). Today it powers search engines, speech assistants, autonomous navigation, and scientific discovery.',
      objectives: [
        'Distinguish between symbolic rule-based AI and data-driven machine learning.',
        'Compare Narrow AI (ANI), Artificial General Intelligence (AGI), and Superintelligence.',
        'Map the relationship between AI, Machine Learning, Deep Learning, and Generative AI.',
        'Identify the perceive-reason-act loop inside modern intelligent agents.'
      ],
      prerequisites: ['basic-statistics']
    },
    explanation: {
      conceptual: [
        'At its core, Artificial Intelligence treats intelligence as computation over representations. Early AI researchers focused on encoding human expertise into formal logic rules and search trees, allowing computers to prove theorems or play board games by evaluating millions of future moves.',
        'Modern AI combines search and optimization with statistical learning. Instead of hand-coding every rule for recognizing a handwritten digit or translating a sentence, engineers design architectures that adjust internal parameters from data to minimize errors on a task objective.'
      ],
      terminology: [
        { term: 'Rational Agent', definition: 'An entity that perceives its environment via sensors and selects actions via actuators to maximize expected performance.' },
        { term: 'Symbolic AI (GOFAI)', definition: 'Classical AI using human-readable symbols, formal logic, and explicit if-then inference rules.' },
        { term: 'Artificial Narrow Intelligence (ANI)', definition: 'AI systems engineered and trained to perform a bounded, specific task reliably.' },
        { term: 'Turing Test', definition: 'Alan Turing’s 1950 imitation benchmark evaluating whether a machine’s conversational behavior is indistinguishable from a human’s.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Perception & Input Encoding', description: 'The system ingests raw signals—text, images, sensor telemetry, or structured records—and converts them into numerical or symbolic representations.' },
        { stepNumber: 2, title: 'Knowledge Representation & Inference', description: 'Internal models or knowledge graphs evaluate relationships, constraints, or learned feature weights.' },
        { stepNumber: 3, title: 'Decision or Prediction', description: 'An algorithm scores candidate outputs or actions against an objective function.' },
        { stepNumber: 4, title: 'Action & Feedback', description: 'The agent outputs a recommendation, classification, or physical control signal and optionally updates from observed outcomes.' }
      ],
      components: [
        { name: 'Knowledge Base / Model Weights', role: 'Stores structured domain facts or learned statistical parameters.' },
        { name: 'Search & Inference Engine', role: 'Evaluates candidate paths, plans sequences, or runs forward passes.' },
        { name: 'Objective / Utility Function', role: 'Defines what counts as a successful or accurate outcome.' },
        { name: 'Interface & Guardrails', role: 'Connects sensors, APIs, and human oversight policies.' }
      ],
      realWorldExamples: [
        'AlphaFold predicting 3D protein structures from amino acid sequences to accelerate biology research.',
        'GPS routing engines combining A* graph search with real-time traffic prediction models.'
      ],
      applications: [
        'Clinical imaging triage and drug discovery',
        'Real-time fraud detection in financial networks',
        'Multilingual speech recognition and live translation',
        'Industrial predictive maintenance and robotics'
      ],
      advantages: [
        'Processes vast multimodal datasets faster than human inspection.',
        'Operates continuously with consistent decision criteria.',
        'Uncovers subtle correlations across high-dimensional variables.'
      ],
      limitations: [
        'Narrow systems fail unpredictably outside their training distribution.',
        'Lacks genuine grounded common sense and causal understanding.',
        'High compute, energy, and curated data requirements for frontier models.'
      ],
      misconceptions: [
        { myth: 'AI systems understand meaning the way humans do.', reality: 'Current AI manipulates statistical or symbolic representations without subjective consciousness or lived understanding.' },
        { myth: 'AI and Machine Learning are identical terms.', reality: 'AI is the broad umbrella field; Machine Learning is a subset focused on learning patterns from data.' }
      ]
    },
    notes: {
      introduction: 'Artificial Intelligence encompasses every computational technique that enables machines to mimic or augment cognitive tasks such as planning, visual perception, and language processing.',
      coreConcepts: [
        'AI acts as the overarching discipline containing symbolic logic, search algorithms, machine learning, and robotics.',
        'Intelligent agents operate in a continuous cycle: Perceive -> Represent -> Reason/Learn -> Act.',
        'All deployed production systems today are Narrow AI specialized for bounded domains.'
      ],
      howItWorks: 'Classical AI searches over explicit state spaces using heuristics (such as A* search), while statistical AI optimizes parameterized functions over training datasets so predictions generalize to unseen inputs.',
      importantComponents: [
        'State representation and feature encoding',
        'Search, planning, or learned inference engine',
        'Performance metric or utility function',
        'Feedback and safety monitoring layer'
      ],
      examples: [
        'Chess engines using heuristic tree search paired with neural position evaluators.',
        'Spam filters combining Bayesian inference with learned text classifiers.'
      ],
      applications: [
        'Healthcare diagnostics',
        'Autonomous logistics and warehouse routing',
        'Natural language interfaces and accessibility tools'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Scale and speed on repetitive cognitive tasks', 'Consistent evaluation of complex multi-variable inputs'],
        disadvantages: ['Brittleness under distribution shift', 'Dependence on data quality and clear problem framing']
      },
      keyTakeaways: [
        'AI is broader than Machine Learning and includes symbolic reasoning and search.',
        'Every practical AI system relies on clearly defined representations and performance measures.',
        'Human oversight remains vital when deploying AI into high-stakes domains.'
      ],
      summary: 'Artificial Intelligence unites logic, search, and statistical learning to build goal-directed systems. Understanding where symbolic rules end and data-driven learning begins provides the foundation for every topic that follows.'
    },
    resources: [
      {
        id: 'ai-res-1',
        title: 'What Is Artificial Intelligence (AI)?',
        publisherOrAuthor: 'IBM Think',
        description: 'Comprehensive conceptual overview covering AI history, weak vs. strong AI, and enterprise architectures.',
        whyUseful: 'Establishes crystal-clear boundaries between AI, Machine Learning, and Deep Learning for beginners.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/artificial-intelligence',
        verified: true
      },
      {
        id: 'ai-res-2',
        title: 'CS188: Introduction to Artificial Intelligence',
        publisherOrAuthor: 'UC Berkeley EECS',
        description: 'Full university course covering intelligent agents, heuristic search, Markov decision processes, and probabilistic reasoning.',
        whyUseful: 'Provides rigorous academic foundations beyond modern neural networks, including classical search and planning.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Intermediate',
        estimatedTime: '6 hours',
        url: 'https://inst.eecs.berkeley.edu/~cs188/',
        verified: true
      },
      {
        id: 'ai-res-3',
        title: 'Artificial Intelligence (Stanford Encyclopedia of Philosophy)',
        publisherOrAuthor: 'Stanford University',
        description: 'Peer-reviewed philosophical and technical analysis of GOFAI, connectionism, and the Turing Test.',
        whyUseful: 'Deepens conceptual understanding of what intelligence means computationally and philosophically.',
        category: 'Advanced Reading Materials',
        difficulty: 'Advanced',
        estimatedTime: '45 min',
        url: 'https://plato.stanford.edu/entries/artificial-intelligence/',
        verified: true
      },
      {
        id: 'ai-res-4',
        title: 'Google Machine Learning & AI Foundations',
        publisherOrAuthor: 'Google for Developers',
        description: 'Structured developer learning modules explaining how modern AI systems learn from data and evaluate predictions.',
        whyUseful: 'Bridges high-level AI concepts directly into practical engineering workflows.',
        category: 'Official Documentation',
        difficulty: 'Beginner',
        estimatedTime: '30 min',
        url: 'https://developers.google.com/machine-learning/crash-course',
        verified: true
      },
      {
        id: 'ai-res-5',
        title: 'OECD AI Principles Overview',
        publisherOrAuthor: 'OECD.AI Policy Observatory',
        description: 'Intergovernmental standards defining trustworthy, human-centered Artificial Intelligence deployment.',
        whyUseful: 'Connects foundational AI capabilities directly to global governance and real-world impact.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '20 min',
        url: 'https://oecd.ai/en/ai-principles',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['basic-statistics'],
      related: ['machine-learning', 'responsible-ai'],
      advanced: ['deep-learning', 'reinforcement-learning'],
      nextFlashcards: ['machine-learning', 'supervised-learning']
    },
    quiz: [
      {
        id: 'ai-q1',
        question: 'Which statement accurately describes the relationship between Artificial Intelligence and Machine Learning?',
        options: [
          'Machine Learning is a broader field that contains Artificial Intelligence.',
          'Artificial Intelligence is the umbrella discipline, and Machine Learning is a data-driven subset within it.',
          'Artificial Intelligence and Machine Learning are mutually exclusive approaches.',
          'Machine Learning only refers to hardware accelerators used by AI.'
        ],
        correctIndex: 1,
        explanation: 'AI includes symbolic logic, search, planning, and robotics in addition to Machine Learning, which focuses specifically on learning patterns from data.'
      },
      {
        id: 'ai-q2',
        question: 'What distinguishes Narrow AI from Artificial General Intelligence (AGI)?',
        options: [
          'Narrow AI cannot use neural networks.',
          'Narrow AI is specialized for bounded tasks, whereas AGI refers to human-level adaptability across diverse domains.',
          'AGI is already deployed in most consumer search engines.',
          'Narrow AI requires no training data or human programming.'
        ],
        correctIndex: 1,
        explanation: 'All current production systems—including LLMs and game-playing engines—are Narrow AI specialized for specific problem spaces.'
      },
      {
        id: 'ai-q3',
        question: 'In classical Symbolic AI (GOFAI), how is domain knowledge primarily represented?',
        options: [
          'As billions of continuous floating-point weights learned via backpropagation',
          'As explicit human-readable symbols, logic statements, and inference rules',
          'As random pixel clusters compressed inside an autoencoder',
          'As unlabelled audio waveforms'
        ],
        correctIndex: 1,
        explanation: 'Symbolic AI encodes knowledge into formal symbols and logical rules rather than sub-symbolic statistical weights.'
      },
      {
        id: 'ai-q4',
        question: 'In the intelligent agent model, what guides an agent when choosing between candidate actions?',
        options: [
          'A random number generator with no feedback',
          'A utility or objective function measuring expected performance',
          'The physical clock speed of the CPU alone',
          'The number of HTML elements on a web page'
        ],
        correctIndex: 1,
        explanation: 'Rational agents select actions that maximize an expected performance or utility measure given their perceptions and knowledge.'
      },
      {
        id: 'ai-q5',
        question: 'Which is a genuine limitation of modern Narrow AI systems?',
        options: [
          'They cannot process numerical tables.',
          'They can fail unpredictably when inputs shift outside their training distribution.',
          'They never require electricity or compute resources.',
          'They automatically verify all factual claims against reality.'
        ],
        correctIndex: 1,
        explanation: 'Distribution shift remains a core weakness: models trained on one data distribution often degrade sharply on unfamiliar scenarios.'
      }
    ]
  },

  {
    slug: 'machine-learning',
    title: 'Machine Learning',
    category: 'Machine Learning',
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    illustrationUrl: '/src/assets/images/edu_machine_learning_1796033320653.jpg',
    illustrationCaption: 'Data clusters separated by a learned decision boundary curve inferred from training examples.',
    diagramType: 'ml-pipeline',
    diagramTitle: 'Interactive Machine Learning Training & Evaluation Pipeline',
    diagramSubtitle: 'Step through data splitting, model training, validation loss, and test generalization to see how ML avoids memorization.',
    flashcard: {
      question: 'What is Machine Learning, and how does it differ from traditional rule-based programming?',
      answer: 'Machine Learning is a subfield of AI where algorithms learn mathematical patterns from historical data to make predictions or decisions without being explicitly programmed with hard-coded rules.',
      shortExplanation: 'Instead of humans writing rules + data -> answers, Machine Learning takes data + known answers -> learned model rules that generalize to new data.',
      keywords: ['Training Set', 'Generalization', 'Features & Labels', 'Loss Function', 'Overfitting'],
      practicalExample: 'Training a regression model on 50,000 past house sales (square footage, location, age) to predict the price of a newly listed home.'
    },
    overview: {
      definition: 'Machine Learning (ML) is the study of statistical algorithms that improve their performance on a task P as they gain experience E from data, measured by a performance metric.',
      introduction: 'Coined by Arthur Samuel and formalized by Tom Mitchell, Machine Learning flips classical software engineering on its head. Rather than authoring brittle conditional branches for edge cases like spam detection or credit risk, practitioners curate datasets, pick a model family, and optimize a loss function so the model discovers predictive structure automatically.',
      objectives: [
        'Explain the difference between training, validation, and test datasets.',
        'Understand how loss functions and optimization guide model learning.',
        'Diagnose overfitting versus underfitting using the bias-variance trade-off.',
        'Categorize problems into supervised, unsupervised, and reinforcement learning.'
      ],
      prerequisites: ['basic-statistics', 'artificial-intelligence']
    },
    explanation: {
      conceptual: [
        'Every Machine Learning model represents a parameterized mathematical function mapping input features X to outputs Y. During training, the algorithm makes predictions on examples, measures the error (loss) against ground truth or structural criteria, and nudges its parameters to reduce that error.',
        'The true goal of Machine Learning is not memorizing the training dataset—it is generalization: making accurate predictions on brand-new, unseen data drawn from the real world. Evaluating on a held-out test set ensures we measure generalization rather than rote recall.'
      ],
      terminology: [
        { term: 'Feature (X)', definition: 'An individual measurable property or input variable used by a model to make predictions (e.g., pixel brightness or annual income).' },
        { term: 'Label / Target (Y)', definition: 'The ground-truth output value a supervised model learns to predict.' },
        { term: 'Overfitting', definition: 'When a model memorizes noise in the training data and performs poorly on unseen test examples.' },
        { term: 'Underfitting', definition: 'When a model is too simple to capture the underlying trend in the data.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Data Collection & Cleaning', description: 'Gather representative samples, handle missing values, remove leakage, and normalize feature scales.' },
        { stepNumber: 2, title: 'Train / Validation / Test Split', description: 'Partition data into training (fit weights), validation (tune hyperparameters), and test (final unbiased evaluation).' },
        { stepNumber: 3, title: 'Model Selection & Training', description: 'Choose a model family (e.g., linear regression, random forest, gradient boosting) and minimize the training loss.' },
        { stepNumber: 4, title: 'Evaluation & Iteration', description: 'Measure accuracy, F1, or RMSE on held-out data, inspect error slices, and deploy with drift monitoring.' }
      ],
      components: [
        { name: 'Dataset & Feature Pipeline', role: 'Transforms raw records into clean numerical feature vectors.' },
        { name: 'Hypothesis Space (Model)', role: 'Defines the mathematical structure capable of fitting relationships.' },
        { name: 'Loss Function', role: 'Quantifies the gap between model predictions and desired targets.' },
        { name: 'Optimizer', role: 'Searches parameter space to minimize loss efficiently.' }
      ],
      realWorldExamples: [
        'Email providers classifying incoming messages as spam or legitimate using word frequencies and sender signals.',
        'E-commerce platforms predicting delivery delays based on weather, carrier load, and route distance.'
      ],
      applications: [
        'Credit scoring and transaction anomaly detection',
        'Demand forecasting and inventory optimization',
        'Personalized content recommendations',
        'Customer churn prediction'
      ],
      advantages: [
        'Discovers complex non-linear patterns invisible to manual rule-writing.',
        'Continuously adapts as fresh labeled data becomes available.',
        'Scales across millions of predictions per second once trained.'
      ],
      limitations: [
        'Garbage-in, garbage-out: biased or noisy training data produces biased models.',
        'Correlation learned from observational data does not imply causation.',
        'Requires careful monitoring for concept drift as user behavior changes.'
      ],
      misconceptions: [
        { myth: 'More complex models always beat simpler ones.', reality: 'On tabular datasets with moderate sample sizes, regularized linear models or gradient-boosted trees frequently outperform deep neural networks.' },
        { myth: '99% training accuracy means the model is ready for production.', reality: 'High training accuracy alongside low test accuracy is classic overfitting.' }
      ]
    },
    notes: {
      introduction: 'Machine Learning enables computers to infer predictive functions directly from data rather than relying on manually coded heuristics.',
      coreConcepts: [
        'Three primary paradigms: Supervised Learning (labeled data), Unsupervised Learning (unlabeled structure), and Reinforcement Learning (trial-and-error rewards).',
        'Generalization to unseen data—not training score—is the true measure of success.',
        'Data quality, feature engineering, and leakage prevention often matter more than exotic algorithms.'
      ],
      howItWorks: 'During training, inputs flow through a parameterized model to produce predictions. A loss function scores how far off predictions are from ground truth, and an optimizer updates parameters iteratively. Hyperparameters are tuned on a validation split before one final evaluation on a locked test set.',
      importantComponents: [
        'Features and Labels',
        'Train / Validation / Test Splits',
        'Objective / Loss Function',
        'Optimization Algorithm & Regularization'
      ],
      examples: [
        'Linear Regression predicting continuous numerical values like temperature or housing price.',
        'Decision Trees and Random Forests classifying loan applications.'
      ],
      applications: [
        'Financial fraud detection',
        'Predictive equipment maintenance',
        'Medical risk stratification'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Adapts to complex multi-dimensional signals', 'Automates decision rules that cannot be written by hand'],
        disadvantages: ['Vulnerable to spurious correlations and dataset bias', 'Needs ongoing maintenance against data drift']
      },
      keyTakeaways: [
        'Always evaluate on unseen test data kept strictly separate from training.',
        'Balance model capacity carefully to avoid both underfitting and overfitting.',
        'Start with strong simple baselines before scaling up complexity.'
      ],
      summary: 'Machine Learning transforms historical examples into generalizable predictive models through iterative loss minimization, rigorous data splitting, and continuous validation.'
    },
    resources: [
      {
        id: 'ml-res-1',
        title: 'Machine Learning Crash Course',
        publisherOrAuthor: 'Google for Developers',
        description: 'Interactive self-study course with visual widgets covering linear regression, loss, gradient descent, classification, and neural nets.',
        whyUseful: 'Gold-standard beginner-to-intermediate curriculum combining clear intuition with practical exercises.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '15 hours',
        url: 'https://developers.google.com/machine-learning/crash-course',
        verified: true
      },
      {
        id: 'ml-res-2',
        title: 'What Is Machine Learning?',
        publisherOrAuthor: 'IBM Think',
        description: 'Clear breakdown of ML decision processes, error functions, optimization, and supervised vs. unsupervised paradigms.',
        whyUseful: 'Provides an accessible conceptual map connecting ML mechanics to real industry deployments.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/machine-learning',
        verified: true
      },
      {
        id: 'ml-res-3',
        title: 'scikit-learn User Guide',
        publisherOrAuthor: 'scikit-learn Developers',
        description: 'Official technical documentation detailing regression, classification, clustering, cross-validation, and preprocessing APIs.',
        whyUseful: 'Essential hands-on reference when implementing classical machine learning pipelines in Python.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '2 hours',
        url: 'https://scikit-learn.org/stable/user_guide.html',
        verified: true
      },
      {
        id: 'ml-res-4',
        title: 'CS229: Machine Learning Lecture Notes',
        publisherOrAuthor: 'Stanford University',
        description: 'Rigorous university course notes on supervised learning, SVMs, generalization theory, and EM algorithms.',
        whyUseful: 'Gives mathematical depth behind loss functions, regularization, and statistical learning theory.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Advanced',
        estimatedTime: '8 hours',
        url: 'https://cs229.stanford.edu/',
        verified: true
      },
      {
        id: 'ml-res-5',
        title: 'A Few Useful Things to Know About Machine Learning',
        publisherOrAuthor: 'Pedro Domingos (Communications of the ACM)',
        description: 'Classic paper distilling practical lessons on overfitting, feature engineering, the curse of dimensionality, and ensembles.',
        whyUseful: 'Saves learners from the most common real-world pitfalls in applied machine learning.',
        category: 'Research Papers',
        difficulty: 'Intermediate',
        estimatedTime: '35 min',
        url: 'https://homes.cs.washington.edu/~pedrod/papers/cacm12.pdf',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['basic-statistics', 'artificial-intelligence'],
      related: ['supervised-learning', 'unsupervised-learning', 'reinforcement-learning'],
      advanced: ['neural-networks', 'deep-learning', 'model-optimization'],
      nextFlashcards: ['supervised-learning', 'unsupervised-learning']
    },
    quiz: [
      {
        id: 'ml-q1',
        question: 'Why do Machine Learning practitioners keep a held-out test dataset separate from training?',
        options: [
          'To increase the total number of parameters in the model',
          'To measure how well the model generalizes to brand-new, unseen data',
          'Because training algorithms cannot read more than 70% of a file',
          'To intentionally force the model to underfit'
        ],
        correctIndex: 1,
        explanation: 'Testing on held-out data reveals whether the model learned generalizable patterns rather than memorizing the training examples.'
      },
      {
        id: 'ml-q2',
        question: 'A model achieves 99% accuracy on the training set but only 58% accuracy on the validation set. What is happening?',
        options: [
          'Underfitting',
          'Overfitting',
          'Optimal generalization',
          'Zero-shot transfer'
        ],
        correctIndex: 1,
        explanation: 'A large gap between high training performance and poor validation performance indicates overfitting to training noise.'
      },
      {
        id: 'ml-q3',
        question: 'What role does a loss function play during model training?',
        options: [
          'It deletes corrupted rows from the database.',
          'It quantifies the error between model predictions and target values so the optimizer can improve parameters.',
          'It translates Python code into assembly language.',
          'It visualizes the final decision tree.'
        ],
        correctIndex: 1,
        explanation: 'The loss function provides the mathematical signal guiding parameter updates toward better predictions.'
      },
      {
        id: 'ml-q4',
        question: 'Which scenario describes data leakage?',
        options: [
          'Using cross-validation on the training split',
          'Normalizing test features using statistics computed across the combined train+test dataset before splitting',
          'Plotting a confusion matrix after training finishes',
          'Removing duplicate rows from training data'
        ],
        correctIndex: 1,
        explanation: 'Computing scaling or feature statistics using test data leaks information from the future evaluation set into training, inflating test scores artificially.'
      },
      {
        id: 'ml-q5',
        question: 'What is the primary purpose of the validation split (as opposed to the test split)?',
        options: [
          'To serve as a one-time final benchmark after all decisions are locked',
          'To tune hyperparameters and compare candidate model architectures during development',
          'To store user passwords securely',
          'To replace the need for labels in supervised learning'
        ],
        correctIndex: 1,
        explanation: 'The validation set guides model selection and hyperparameter tuning; the test set remains untouched until final evaluation.'
      }
    ]
  },

  {
    slug: 'deep-learning',
    title: 'Deep Learning',
    category: 'Deep Learning',
    difficulty: 'Intermediate',
    estimatedTime: '30 min',
    illustrationUrl: '/src/assets/images/edu_deep_learning_1796033320064.jpg',
    illustrationCaption: 'Cascading neural network layers composing raw inputs into hierarchical abstract representations.',
    diagramType: 'deep-layers',
    diagramTitle: 'Hierarchical Representation Learning Explorer',
    diagramSubtitle: 'Inspect how successive neural layers transform raw pixels or tokens from simple edges into high-level semantic concepts.',
    flashcard: {
      question: 'What makes Deep Learning "deep," and why did it transform computer vision and language?',
      answer: 'Deep Learning uses multi-layered artificial neural networks that automatically learn hierarchical representations directly from raw unstructured data such as images, audio, and text.',
      shortExplanation: 'Unlike classical ML requiring manual feature engineering, deep networks stack many non-linear layers so early layers detect low-level patterns and deeper layers compose abstract concepts.',
      keywords: ['Representation Learning', 'Hidden Layers', 'Backpropagation', 'CNN & Transformer', 'GPU Parallelism'],
      practicalExample: 'In medical imaging, early convolutional layers detect cell edges, middle layers detect textures, and deep layers classify malignant tissue structures.'
    },
    overview: {
      definition: 'Deep Learning is a specialized branch of Machine Learning built on artificial neural networks with multiple stacked hidden layers that learn end-to-end hierarchical feature representations.',
      introduction: 'Prior to 2012, computer vision and speech engineers spent years hand-crafting feature extractors like SIFT or MFCCs. Deep Learning replaced manual feature design with deep differentiable architectures trained via backpropagation on large datasets and GPUs, triggering breakthroughs in vision, translation, and generative modeling.',
      objectives: [
        'Explain how hierarchical representation learning eliminates manual feature engineering.',
        'Contrast Convolutional Neural Networks (CNNs), Recurrent networks, and Transformers.',
        'Understand why non-linear activation functions (ReLU, GELU) are indispensable in deep stacks.',
        'Identify the compute, data, and interpretability trade-offs of deep models.'
      ],
      prerequisites: ['machine-learning', 'neural-networks']
    },
    explanation: {
      conceptual: [
        'Without non-linear activation functions, stacking 100 linear layers mathematically collapses into a single linear transformation. Deep Learning works because each layer applies an affine matrix multiplication followed by a non-linearity (such as ReLU or GELU), allowing the network to fold and warp input space into separable manifolds.',
        'As depth increases, representations become progressively more invariant and semantic. Early layers capture local geometry (edges, phonemes, subwords), while deeper layers represent whole objects, intent, or syntactic structure.'
      ],
      terminology: [
        { term: 'Representation Learning', definition: 'Learning useful internal features directly from raw inputs rather than relying on hand-engineered descriptors.' },
        { term: 'Backpropagation', definition: 'Efficient application of the chain rule to compute gradients of the loss with respect to every weight from output layer back to input.' },
        { term: 'Residual Connection (Skip Connection)', definition: 'Adding a layer’s input directly to its output (x + F(x)), preventing vanishing gradients in very deep networks.' },
        { term: 'Activation Function', definition: 'A non-linear function applied element-wise (e.g., ReLU, GELU, Sigmoid) enabling networks to approximate complex non-linear functions.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Forward Pass', description: 'Raw tensors propagate sequentially through embedding, convolutional, or attention layers to emit logits or predictions.' },
        { stepNumber: 2, title: 'Loss Computation', description: 'Cross-entropy or mean-squared error measures discrepancy against target labels.' },
        { stepNumber: 3, title: 'Backward Pass (Autodiff)', description: 'Reverse-mode automatic differentiation computes exact parameter gradients across every layer.' },
        { stepNumber: 4, title: 'Optimizer Step', description: 'Optimizers like AdamW update millions or billions of weights across mini-batches over multiple epochs.' }
      ],
      components: [
        { name: 'Input Embeddings / Patch Projections', role: 'Maps discrete tokens or image pixels into dense continuous vectors.' },
        { name: 'Hidden Feature Layers (CNN / Attention / MLP)', role: 'Extracts spatial, sequential, or contextual abstractions.' },
        { name: 'Normalization & Residual Paths', role: 'Stabilizes activations and gradient flow across dozens of layers.' },
        { name: 'Task Head', role: 'Projects final hidden states into class probabilities or continuous outputs.' }
      ],
      realWorldExamples: [
        'ResNet image classifiers diagnosing diabetic retinopathy from retinal fundus photographs.',
        'Whisper speech-to-text encoders transcribing noisy multilingual audio in real time.'
      ],
      applications: [
        'Autonomous perception and LiDAR/camera fusion',
        'Natural language translation and summarization',
        'Protein folding and molecular property prediction',
        'Real-time speech synthesis and noise cancellation'
      ],
      advantages: [
        'Scales gracefully: accuracy continues improving with larger models and datasets.',
        'Excels on unstructured modalities (vision, audio, video, text) where manual rules fail.',
        'Supports transfer learning via pre-trained foundation backbones.'
      ],
      limitations: [
        'Requires large labeled or self-supervised datasets and specialized GPU/TPU hardware.',
        'Internal decision pathways are harder to audit than shallow decision trees.',
        'Susceptible to adversarial perturbations if not hardened.'
      ],
      misconceptions: [
        { myth: 'Deep Learning networks work identically to biological human brains.', reality: 'Artificial neurons are loose mathematical abstractions; backpropagation and tensor matrix ops differ fundamentally from biological synapses.' },
        { myth: 'Deep Learning is always superior to classical ML.', reality: 'For small tabular datasets, gradient boosted trees (XGBoost/LightGBM) are often faster, cheaper, and more accurate.' }
      ]
    },
    notes: {
      introduction: 'Deep Learning employs multi-layer neural architectures to extract hierarchical abstractions directly from raw unstructured data.',
      coreConcepts: [
        'Depth + non-linear activations create expressive hierarchical feature spaces.',
        'Residual connections and layer normalization unlock training networks hundreds of layers deep.',
        'Transfer learning lets teams fine-tune pre-trained backbones instead of training from scratch.'
      ],
      howItWorks: 'Mini-batches of raw tensors pass forward through stacked parameterized layers. Automatic differentiation backpropagates loss gradients via the chain rule, and adaptive optimizers update weights across GPUs.',
      importantComponents: [
        'Non-linear activations (ReLU, GELU)',
        'Backpropagation & Autodiff',
        'Skip/Residual Connections & Normalization',
        'Specialized architectures: CNNs, RNNs, Transformers'
      ],
      examples: [
        'Convolutional layers learning Gabor-like edge detectors in layer 1 and object parts in layer 4.',
        'Pre-trained vision transformers fine-tuned for satellite deforestation monitoring.'
      ],
      applications: [
        'Computer vision & medical diagnostics',
        'Speech recognition & synthesis',
        'Foundation language and multimodal models'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Eliminates brittle manual feature engineering', 'State-of-the-art accuracy on perception and language tasks'],
        disadvantages: ['High compute/energy cost', 'Lower out-of-the-box interpretability']
      },
      keyTakeaways: [
        'Non-linearities are what give depth its expressive power.',
        'Transfer learning dramatically reduces the data needed for downstream tasks.',
        'Choose architecture by modality: CNN/ViT for vision, Transformers for sequences.'
      ],
      summary: 'Deep Learning transformed AI by replacing manual feature engineering with end-to-end hierarchical representation learning powered by backpropagation, skip connections, and massive parallel compute.'
    },
    resources: [
      {
        id: 'dl-res-1',
        title: 'MIT 6.S191: Introduction to Deep Learning',
        publisherOrAuthor: 'Massachusetts Institute of Technology',
        description: 'Official MIT bootcamp covering deep sequence modeling, computer vision, generative models, and reinforcement learning with Colab labs.',
        whyUseful: 'Fast-paced, visual, and up-to-date university curriculum directly from MIT lecturers.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Intermediate',
        estimatedTime: '10 hours',
        url: 'https://introtodeeplearning.com/',
        verified: true
      },
      {
        id: 'dl-res-2',
        title: 'PyTorch Official Tutorials',
        publisherOrAuthor: 'PyTorch / Linux Foundation',
        description: 'Hands-on guides starting from tensors and autograd to building CNNs, transformers, and distributed training loops.',
        whyUseful: 'Teaches modern deep learning implementation using the industry-standard research and production framework.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '4 hours',
        url: 'https://pytorch.org/tutorials/',
        verified: true
      },
      {
        id: 'dl-res-3',
        title: 'Deep Learning (Nature Review Paper)',
        publisherOrAuthor: 'Yann LeCun, Yoshua Bengio & Geoffrey Hinton',
        description: 'Landmark 2015 Turing Award winners’ synthesis explaining backpropagation, representation learning, CNNs, and RNNs.',
        whyUseful: 'Authoritative conceptual paper explaining why multi-layer representations transformed AI.',
        category: 'Research Papers',
        difficulty: 'Intermediate',
        estimatedTime: '40 min',
        url: 'https://www.cs.toronto.edu/~hinton/absps/NatureDeepReview.pdf',
        verified: true
      },
      {
        id: 'dl-res-4',
        title: 'Dive into Deep Learning (D2L.ai)',
        publisherOrAuthor: 'Aston Zhang, Zachary C. Lipton, Mu Li & Alex Smola',
        description: 'Interactive open-source textbook with runnable PyTorch/JAX code notebooks covering theory and implementation side by side.',
        whyUseful: 'Bridges mathematical derivations directly to executable deep learning code.',
        category: 'Advanced Reading Materials',
        difficulty: 'Advanced',
        estimatedTime: '20 hours',
        url: 'https://d2l.ai/',
        verified: true
      },
      {
        id: 'dl-res-5',
        title: 'TensorFlow Official Tutorials',
        publisherOrAuthor: 'Google TensorFlow Team',
        description: 'Step-by-step Keras and TensorFlow notebooks covering image classification, text modeling, and model deployment.',
        whyUseful: 'Great interactive notebooks runnable immediately in browser environments.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '3 hours',
        url: 'https://www.tensorflow.org/tutorials',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['machine-learning', 'neural-networks'],
      related: ['model-optimization', 'supervised-learning'],
      advanced: ['generative-ai', 'large-language-models'],
      nextFlashcards: ['neural-networks', 'generative-ai']
    },
    quiz: [
      {
        id: 'dl-q1',
        question: 'What happens mathematically if a 10-layer neural network uses no non-linear activation functions?',
        options: [
          'It trains 10x faster with higher accuracy.',
          'It collapses into an equivalent single linear transformation, losing deep representational power.',
          'It automatically converts into a convolutional network.',
          'It prevents overfitting completely.'
        ],
        correctIndex: 1,
        explanation: 'Compositions of linear matrices remain a single linear matrix; non-linearities like ReLU or GELU are required for depth to model complex surfaces.'
      },
      {
        id: 'dl-q2',
        question: 'Why are residual (skip) connections critical in very deep neural networks?',
        options: [
          'They allow gradients to flow directly across layers, mitigating vanishing gradients.',
          'They remove the need for any training data.',
          'They convert continuous outputs into SQL queries.',
          'They eliminate the loss function during training.'
        ],
        correctIndex: 0,
        explanation: 'Skip connections create direct gradient highways during backpropagation, making training networks with dozens or hundreds of layers stable.'
      },
      {
        id: 'dl-q3',
        question: 'What is "representation learning" in Deep Learning?',
        options: [
          'Manually writing regex rules to extract features from text',
          'Automatically discovering multi-level features directly from raw inputs during training',
          'Printing bar charts of dataset statistics',
          'Storing raw JPEG files inside a SQL database'
        ],
        correctIndex: 1,
        explanation: 'Deep networks learn layered internal representations (edges -> shapes -> objects) automatically without manual feature engineering.'
      },
      {
        id: 'dl-q4',
        question: 'Which practice lets practitioners build accurate deep learning models when they only have a small domain dataset?',
        options: [
          'Increasing the learning rate to 10.0',
          'Transfer learning / fine-tuning a pre-trained backbone model',
          'Removing all validation splits',
          'Using zero hidden layers'
        ],
        correctIndex: 1,
        explanation: 'Fine-tuning a pre-trained model reuses general visual or linguistic representations learned on massive corpora.'
      },
      {
        id: 'dl-q5',
        question: 'When might classical tabular ML (like gradient boosted trees) be preferred over Deep Learning?',
        options: [
          'When classifying 4K video streams',
          'When working with small-to-medium structured tabular datasets where interpretability and fast training matter',
          'When generating photorealistic images from text prompts',
          'When performing real-time speech transcription'
        ],
        correctIndex: 1,
        explanation: 'Gradient boosted decision trees frequently match or outperform deep nets on moderate-sized tabular data at a fraction of the compute cost.'
      }
    ]
  },

  {
    slug: 'generative-ai',
    title: 'Generative AI',
    category: 'Generative AI & LLMs',
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    illustrationUrl: '/src/assets/images/edu_generative_llm_1796033319596.jpg',
    illustrationCaption: 'Structured token sequences and attention pathways synthesizing new coherent artifacts.',
    diagramType: 'generative-diffusion-llm',
    diagramTitle: 'Discriminative vs. Generative Modeling Explorer',
    diagramSubtitle: 'Switch between classification boundaries (discriminative) and probability distribution synthesis (generative) to see how GenAI creates new outputs.',
    flashcard: {
      question: 'How does Generative AI differ from traditional Discriminative AI models?',
      answer: 'Generative AI learns the underlying probability distribution of data to create brand-new content—such as text, images, code, or audio—whereas discriminative models learn boundaries to classify or score existing inputs.',
      shortExplanation: 'Discriminative models ask "Is this email spam or not?" (P(Y|X)); Generative models learn how realistic emails or images are structured (P(X) or P(X|Prompt)) so they can sample original artifacts.',
      keywords: ['Foundation Models', 'Probability Distribution', 'Transformers', 'Diffusion Models', 'Multimodal'],
      practicalExample: 'Drafting tailored unit tests for a TypeScript function or synthesizing a concept storyboard illustration from a text description.'
    },
    overview: {
      definition: 'Generative Artificial Intelligence refers to deep learning models trained on vast corpora to learn complex data distributions and synthesize novel, coherent artifacts across text, imagery, audio, video, and code.',
      introduction: 'While early AI focused on classifying inputs into predefined buckets, Generative AI creates outputs conditioned on user prompts. Powered by Transformers for sequential media and Diffusion models for continuous visual/audio spaces, generative models act as adaptable foundation engines across creative, scientific, and engineering workflows.',
      objectives: [
        'Contrast discriminative models P(Y|X) with generative models P(X|Prompt).',
        'Understand the two dominant generative architectures: Autoregressive Transformers and Diffusion Models.',
        'Trace how pre-training followed by alignment transforms a raw generator into a helpful assistant.',
        'Evaluate creative productivity gains alongside copyright, verification, and hallucination risks.'
      ],
      prerequisites: ['deep-learning']
    },
    explanation: {
      conceptual: [
        'Traditional machine learning models partition an input space: given pixels, output "cat" or "dog". Generative models instead learn the statistical geometry of the data itself. Once a model captures how words follow words or how shapes compose photographs, sampling from that learned distribution produces outputs that never existed verbatim in training.',
        'Two paradigms dominate modern GenAI. Autoregressive models (like LLMs) generate sequences one token at a time conditioned on prior tokens. Diffusion models start from pure Gaussian noise and iteratively denoise an image or audio spectrogram across steps guided by text embeddings.'
      ],
      terminology: [
        { term: 'Foundation Model', definition: 'A large-scale model pre-trained on broad unlabeled data that can be adapted to dozens of downstream tasks.' },
        { term: 'Autoregressive Generation', definition: 'Predicting the next element in a sequence conditioned on all preceding elements, then feeding it back as input.' },
        { term: 'Diffusion Model', definition: 'A generative architecture trained to reverse a gradual noise-corruption process to synthesize high-resolution images or audio.' },
        { term: 'Multimodal Model', definition: 'A model capable of jointly reasoning across multiple input/output modalities such as text, images, audio, and code.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Large-Scale Pre-training', description: 'Self-supervised training on web text, code, or image-caption pairs learns general world structure without manual labels.' },
        { stepNumber: 2, title: 'Instruction Fine-Tuning (SFT)', description: 'Curated prompt-response demonstrations teach the model how to follow user instructions cleanly.' },
        { stepNumber: 3, title: 'Preference Alignment', description: 'Techniques like RLHF or DPO steer outputs toward helpfulness, accuracy, and safety boundaries.' },
        { stepNumber: 4, title: 'Prompt-Conditioned Sampling', description: 'At inference, decoding parameters (temperature, top-p) control creativity vs. determinism.' }
      ],
      components: [
        { name: 'Encoder / Tokenizer', role: 'Translates prompts and multimodal inputs into latent vectors.' },
        { name: 'Generative Backbone (Transformer / U-Net / DiT)', role: 'Models conditional dependencies across space or sequence.' },
        { name: 'Sampler / Decoder', role: 'Draws tokens or denoises latent grids into human-readable output.' },
        { name: 'Safety & Grounding Filters', role: 'Enforces policy constraints and connects external retrieval sources.' }
      ],
      realWorldExamples: [
        'Code assistants autocompleting multi-file refactorings while adhering to repository type definitions.',
        'Molecular generative models proposing novel candidate ligands conditioned on target protein binding pockets.'
      ],
      applications: [
        'Software engineering copilot workflows and documentation synthesis',
        'Interactive tutoring, personalized study guides, and translation',
        'Synthetic data generation for rare edge-case testing',
        'Rapid design prototyping and visual asset exploration'
      ],
      advantages: [
        'One pre-trained foundation model handles summarizing, drafting, coding, and reasoning.',
        'Natural-language interface lowers barriers for non-programmers.',
        'Accelerates ideation and first-draft creation across knowledge work.'
      ],
      limitations: [
        'Stochastic generation can fabricate confident inaccuracies (hallucinations).',
        'High inference latency and energy footprint compared to lightweight classifiers.',
        'Outputs require human verification in legal, medical, and engineering contexts.'
      ],
      misconceptions: [
        { myth: 'Generative AI copies and pastes exact paragraphs from a hidden database.', reality: 'Models store compressed statistical parameters, not a verbatim lookup database—though memorization of frequent phrases can occur without safeguards.' },
        { myth: 'Higher temperature always produces smarter answers.', reality: 'Higher temperature increases randomness and variety, which aids brainstorming but raises factual error rates.' }
      ]
    },
    notes: {
      introduction: 'Generative AI learns the probabilistic structure of text, images, audio, and code to synthesize original artifacts conditioned on prompts.',
      coreConcepts: [
        'Discriminative models classify inputs; Generative models synthesize outputs from learned distributions.',
        'Autoregressive Transformers generate sequential tokens; Diffusion models iteratively refine noisy latents into images.',
        'Pre-training builds capability; post-training alignment shapes usefulness and safety.'
      ],
      howItWorks: 'Self-supervised pre-training teaches a foundation model to reconstruct masked or next tokens (or reverse added Gaussian noise). During inference, a user prompt conditions the probability distribution, and a sampler selects outputs step by step.',
      importantComponents: [
        'Self-supervised pre-training objective',
        'Transformer or Diffusion backbone',
        'Alignment (SFT + RLHF/DPO)',
        'Sampling controls (Temperature, Top-p)'
      ],
      examples: [
        'Text-to-code generation transforming natural specifications into typed functions.',
        'Text-to-image diffusion models rendering architectural concepts.'
      ],
      applications: [
        'Software & technical writing assistance',
        'Multimodal education & accessibility',
        'Biotech & materials discovery'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Versatile general-purpose interface', 'Dramatic acceleration of drafting and synthesis'],
        disadvantages: ['Risk of plausible-sounding hallucinations', 'Significant compute cost and attribution complexity']
      },
      keyTakeaways: [
        'Always match decoding settings (low vs. high temperature) to your task: factual vs. creative.',
        'Generative outputs are probabilistic samples, not verified database lookups.',
        'Combining Generative AI with retrieval (RAG) anchors outputs in verifiable facts.'
      ],
      summary: 'Generative AI marks a shift from analyzing existing inputs to synthesizing novel multimodal content via foundation models, conditioned by prompts and guided by alignment.'
    },
    resources: [
      {
        id: 'genai-res-1',
        title: 'Introduction to Generative AI Learning Path',
        publisherOrAuthor: 'Google Cloud Skills Boost',
        description: 'Foundational microlearning covering what Generative AI is, model types, and how it differs from traditional ML.',
        whyUseful: 'Concise visual introduction tailored specifically for learners new to generative architectures.',
        category: 'Interactive Tutorials',
        difficulty: 'Beginner',
        estimatedTime: '45 min',
        url: 'https://www.cloudskillsboost.google/course_templates/536',
        verified: true
      },
      {
        id: 'genai-res-2',
        title: 'What Is Generative AI?',
        publisherOrAuthor: 'IBM Think',
        description: 'Deep conceptual breakdown of foundation models, diffusion, variational autoencoders, and transformers.',
        whyUseful: 'Explains how different generative model families work side by side.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '20 min',
        url: 'https://www.ibm.com/think/topics/generative-ai',
        verified: true
      },
      {
        id: 'genai-res-3',
        title: 'DeepLearning.AI Short Courses (Generative AI)',
        publisherOrAuthor: 'DeepLearning.AI',
        description: 'Practical developer courses co-created with AI labs on diffusion models, multimodal prompting, and generative apps.',
        whyUseful: 'Hands-on bridge between conceptual understanding and building working generative workflows.',
        category: 'Interactive Tutorials',
        difficulty: 'Intermediate',
        estimatedTime: '2 hours',
        url: 'https://www.deeplearning.ai/short-courses/',
        verified: true
      },
      {
        id: 'genai-res-4',
        title: 'Attention Is All You Need',
        publisherOrAuthor: 'Vaswani et al. (Google Brain / NeurIPS 2017)',
        description: 'The foundational paper introducing the Transformer architecture that underpins modern generative text and multimodal systems.',
        whyUseful: 'Essential primary source explaining self-attention and parallel sequence modeling.',
        category: 'Research Papers',
        difficulty: 'Advanced',
        estimatedTime: '1 hour',
        url: 'https://arxiv.org/abs/1706.03762',
        verified: true
      },
      {
        id: 'genai-res-5',
        title: 'Hugging Face LLM & NLP Course',
        publisherOrAuthor: 'Hugging Face',
        description: 'Open-source curriculum exploring how generative transformers are trained, tokenized, and fine-tuned.',
        whyUseful: 'Lets learners inspect real generative pipelines using open weights.',
        category: 'Official Documentation',
        difficulty: 'Intermediate',
        estimatedTime: '5 hours',
        url: 'https://huggingface.co/learn/nlp-course/chapter1/1',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['deep-learning'],
      related: ['large-language-models', 'prompt-engineering', 'ai-hallucinations'],
      advanced: ['tokens-and-context-windows', 'responsible-ai'],
      nextFlashcards: ['large-language-models', 'tokens-and-context-windows']
    },
    quiz: [
      {
        id: 'genai-q1',
        question: 'What is the core difference between discriminative AI and generative AI?',
        options: [
          'Discriminative AI only works on audio; Generative AI only works on text.',
          'Discriminative AI learns decision boundaries to classify inputs, while Generative AI learns data distributions to synthesize new content.',
          'Discriminative AI uses neural networks, while Generative AI uses SQL queries.',
          'Generative AI never requires pre-training.'
        ],
        correctIndex: 1,
        explanation: 'Discriminative models estimate P(Y|X) to distinguish labels; generative models estimate data distributions to create original samples.'
      },
      {
        id: 'genai-q2',
        question: 'How do modern Diffusion Models generate images from text prompts?',
        options: [
          'By searching Google Images and cropping pixels together',
          'By starting from random noise and iteratively denoising it into a coherent image guided by prompt embeddings',
          'By running a single linear regression on RGB averages',
          'By generating HTML tables of pixel hex codes'
        ],
        correctIndex: 1,
        explanation: 'Diffusion models reverse a learned noise-addition process step by step to turn Gaussian noise into structured images.'
      },
      {
        id: 'genai-q3',
        question: 'What is a "Foundation Model"?',
        options: [
          'A tiny 3-parameter linear model used only for unit tests',
          'A large model pre-trained on broad unlabeled data that can be adapted across many downstream tasks',
          'A hardware cooling unit inside a data center',
          'A database schema for storing user profiles'
        ],
        correctIndex: 1,
        explanation: 'Foundation models acquire broad representations during self-supervised pre-training and adapt via prompting or fine-tuning.'
      },
      {
        id: 'genai-q4',
        question: 'What does increasing the "temperature" parameter during text generation typically do?',
        options: [
          'Increases CPU fan speed without changing output text',
          'Flattens the next-token probability distribution, making outputs more varied and creative but potentially less factual',
          'Makes the context window infinitely large',
          'Guarantees zero hallucinations'
        ],
        correctIndex: 1,
        explanation: 'Higher temperature gives lower-probability tokens a greater chance of being sampled, boosting diversity at the risk of incoherence.'
      },
      {
        id: 'genai-q5',
        question: 'Why are SFT (Supervised Fine-Tuning) and preference alignment (RLHF/DPO) applied after pre-training?',
        options: [
          'To teach a raw next-token predictor to follow instructions helpfully and safely',
          'To erase everything learned during pre-training',
          'To convert images back into raw CSV files',
          'To disable tokenization completely'
        ],
        correctIndex: 0,
        explanation: 'Pre-training teaches language statistics; instruction tuning and alignment teach helpful, safe conversational behavior.'
      }
    ]
  },

  {
    slug: 'large-language-models',
    title: 'Large Language Models',
    category: 'Generative AI & LLMs',
    difficulty: 'Intermediate',
    estimatedTime: '30 min',
    illustrationUrl: '/src/assets/images/edu_generative_llm_1796033319596.jpg',
    illustrationCaption: 'Self-attention arcs connecting contextual token embeddings across transformer layers.',
    diagramType: 'transformer-attention',
    diagramTitle: 'Transformer Self-Attention & Next-Token Prediction Explorer',
    diagramSubtitle: 'Select a focus word in the sentence to inspect how self-attention weighs contextual clues across preceding tokens before predicting the next token.',
    flashcard: {
      question: 'How do Large Language Models (LLMs) process text and generate coherent responses?',
      answer: 'LLMs are Transformer-based neural networks trained on massive text corpora to predict the next token in a sequence using self-attention mechanisms that weigh relationships across all tokens in context.',
      shortExplanation: 'By stacking self-attention and feed-forward blocks across billions of parameters, LLMs capture grammar, semantics, reasoning patterns, and in-context instructions.',
      keywords: ['Transformer', 'Self-Attention', 'Next-Token Prediction', 'Embeddings', 'In-Context Learning'],
      practicalExample: 'In "The trophy did not fit in the suitcase because it was too big," self-attention links "it" strongly to "trophy" based on semantic context.'
    },
    overview: {
      definition: 'A Large Language Model (LLM) is a deep Transformer neural network with billions of learned parameters pre-trained via self-supervised next-token prediction on diverse text and code corpora.',
      introduction: 'Introduced through the 2017 Transformer architecture and scaled dramatically in models like GPT-3, Gemini, and Claude, LLMs demonstrated an unexpected property: as parameter count and training tokens scale up, models acquire emergent capabilities such as translation, summarization, code synthesis, and zero-shot reasoning directly from prompts.',
      objectives: [
        'Explain why self-attention replaced recurrent networks (RNNs/LSTMs) for sequence modeling.',
        'Trace the journey from raw text -> tokens -> embeddings -> attention -> next-token logits.',
        'Understand Query, Key, and Value (Q, K, V) projections intuitively.',
        'Distinguish pre-training, supervised fine-tuning, and tool-augmented reasoning.'
      ],
      prerequisites: ['deep-learning', 'generative-ai']
    },
    explanation: {
      conceptual: [
        'Earlier sequence models (RNNs) read text strictly left-to-right one step at a time, creating a bottleneck that forgot distant context and prevented parallel GPU training. The Transformer solved both problems with Self-Attention: every token looks directly at all prior tokens simultaneously, computing relevance scores between words regardless of distance.',
        'During pre-training, the LLM repeatedly masks future tokens and tries to predict the next token. That simple objective forces the model to compress syntax, factual associations, coding idioms, and reasoning structures into its weights.'
      ],
      terminology: [
        { term: 'Self-Attention', definition: 'A mechanism computing weighted relationships between every token pair in a sequence using Query, Key, and Value vectors.' },
        { term: 'Logits & Softmax', definition: 'Raw unnormalized vocabulary scores (logits) converted via Softmax into a probability distribution over the next token.' },
        { term: 'Positional Encoding', definition: 'Signals added to token embeddings so the Transformer knows word order despite parallel processing.' },
        { term: 'In-Context Learning', definition: 'An LLM’s ability to adapt to a new task purely from examples supplied inside the prompt without updating weights.' }
      ],
      stepByStep: [
        { stepNumber: 1, title: 'Tokenization & Embedding Lookup', description: 'Input text splits into subword tokens; each token ID maps to a high-dimensional vector plus positional information.' },
        { stepNumber: 2, title: 'Multi-Head Self-Attention', description: 'Multiple attention heads project tokens into Queries, Keys, and Values to gather syntactic and semantic context.' },
        { stepNumber: 3, title: 'Feed-Forward Network (MLP)', description: 'Each token’s updated vector passes through non-linear projections that store and retrieve factual/conceptual associations.' },
        { stepNumber: 4, title: 'Next-Token Sampling', description: 'The final layer outputs probabilities across the vocabulary; one token is sampled and appended for the next iteration.' }
      ],
      components: [
        { name: 'Tokenizer & Embedding Matrix', role: 'Converts text strings into numerical vectors.' },
        { name: 'Causal Attention Mask', role: 'Prevents tokens from peeking at future tokens during training and decoding.' },
        { name: 'Transformer Blocks (Attention + MLP)', role: 'Repeated layers refining contextual meaning.' },
        { name: 'Unembedding / LM Head', role: 'Projects final hidden states onto vocabulary probabilities.' }
      ],
      realWorldExamples: [
        'Summarizing 40-page clinical trial reports into structured executive findings.',
        'Explaining compiler stack traces and proposing targeted bug fixes across repositories.'
      ],
      applications: [
        'Conversational tutoring and Socratic Q&A',
        'Semantic search, synthesis, and document extraction',
        'Code generation, migration, and automated test authoring',
        'Agentic tool use (calling calculators, APIs, or databases)'
      ],
      advantages: [
        'Single architecture generalizes across thousands of linguistic and reasoning tasks.',
        'Follows complex formatting and multi-step instructions via natural language.',
        'Supports tool-calling and retrieval augmentation for live external data.'
      ],
      limitations: [
        'No built-in persistent memory across separate sessions unless explicitly supplied in context.',
        'Quadratic attention cost over ultra-long sequences demands engineering optimizations.',
        'Can generate confident falsehoods when knowledge is missing or ambiguous.'
      ],
      misconceptions: [
        { myth: 'LLMs reason from a built-in truth verifier before speaking.', reality: 'Standard autoregressive LLMs emit one token after another based on contextual likelihood—they do not backtrack internally unless given scratchpad/reasoning tokens or tools.' },
        { myth: 'Larger parameter counts automatically eliminate errors.', reality: 'Scaling improves capability, but grounding, prompt clarity, and post-training alignment remain essential.' }
      ]
    },
    notes: {
      introduction: 'Large Language Models are Transformer networks trained at scale on next-token prediction, capable of versatile language understanding and generation.',
      coreConcepts: [
        'Self-Attention connects every token to relevant context in parallel.',
        'Multi-head attention allows the model to track grammar, coreference, and tone simultaneously.',
        'Autoregressive decoding generates responses token by token.'
      ],
      howItWorks: 'Input tokens become positional embeddings flowing through stacked Multi-Head Causal Self-Attention and Feed-Forward MLP layers. At the output head, Softmax yields probabilities over the vocabulary to pick the next token, repeating until a stop token is reached.',
      importantComponents: [
        'Subword embeddings & positional encodings',
        'Multi-Head Self-Attention (Q, K, V)',
        'Feed-Forward MLPs & Residual Normalization',
        'Vocabulary Softmax Output Head'
      ],
      examples: [
        'Few-shot sentiment classification inside a prompt without fine-tuning.',
        'Resolving pronoun references across multi-sentence passages.'
      ],
      applications: [
        'Intelligent tutoring and knowledge synthesis',
        'Developer coding assistants',
        'Structured data extraction from unstructured reports'
      ],
      advantagesAndDisadvantages: {
        advantages: ['Extraordinary task versatility', 'Parallelizable training on modern accelerators'],
        disadvantages: ['High compute/memory footprint', 'Susceptible to hallucinations without grounding']
      },
      keyTakeaways: [
        'Transformers replaced sequential RNN bottlenecks with parallel self-attention.',
        'Next-token prediction at scale gives rise to powerful in-context learning.',
        'LLMs excel when paired with external tools, verification, and clear context.'
      ],
      summary: 'LLMs combine subword tokenization, Transformer self-attention, and large-scale next-token pre-training to power flexible natural-language intelligence.'
    },
    resources: [
      {
        id: 'llm-res-1',
        title: 'Transformers, Explained Visually (How LLMs Work)',
        publisherOrAuthor: '3Blue1Brown (Grant Sanderson)',
        description: 'Visual mathematical walkthrough of word embeddings, attention heads, MLP blocks, and next-token probability distributions.',
        whyUseful: 'Unmatched visual intuition for how matrices inside an LLM actually manipulate meaning.',
        category: 'YouTube Video Lectures',
        difficulty: 'Beginner',
        estimatedTime: '28 min',
        url: 'https://www.youtube.com/watch?v=wjZofJX0v4M',
        verified: true
      },
      {
        id: 'llm-res-2',
        title: 'Intro to Large Language Models',
        publisherOrAuthor: 'Andrej Karpathy',
        description: 'One-hour accessible lecture explaining pre-training, fine-tuning, scaling laws, tool use, and LLM security.',
        whyUseful: 'Bridges mental models of LLMs as operating systems with practical system design.',
        category: 'YouTube Video Lectures',
        difficulty: 'Beginner',
        estimatedTime: '60 min',
        url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
        verified: true
      },
      {
        id: 'llm-res-3',
        title: 'CS224N: Natural Language Processing with Deep Learning',
        publisherOrAuthor: 'Stanford University',
        description: 'University lecture syllabus and slides covering word vectors, Transformers, pre-training, and RLHF.',
        whyUseful: 'Rigorous academic grounding in NLP and modern language modeling.',
        category: 'University Courses & Lecture Notes',
        difficulty: 'Advanced',
        estimatedTime: '12 hours',
        url: 'https://web.stanford.edu/class/cs224n/',
        verified: true
      },
      {
        id: 'llm-res-4',
        title: 'Language Models are Few-Shot Learners (GPT-3 Paper)',
        publisherOrAuthor: 'Brown et al. (OpenAI / NeurIPS 2020)',
        description: 'Seminal research demonstrating how scaling autoregressive Transformers unlocks in-context few-shot learning.',
        whyUseful: 'Documents the foundational discovery behind modern prompt-based LLM interaction.',
        category: 'Research Papers',
        difficulty: 'Advanced',
        estimatedTime: '1 hour',
        url: 'https://arxiv.org/abs/2005.14165',
        verified: true
      },
      {
        id: 'llm-res-5',
        title: 'What Are Large Language Models?',
        publisherOrAuthor: 'IBM Think',
        description: 'Structured overview of LLM architectures, training stages, and enterprise use cases.',
        whyUseful: 'Concise reference article summarizing key LLM concepts in plain language.',
        category: 'Educational Articles',
        difficulty: 'Beginner',
        estimatedTime: '15 min',
        url: 'https://www.ibm.com/think/topics/large-language-models',
        verified: true
      }
    ],
    relatedPath: {
      prerequisites: ['deep-learning', 'generative-ai'],
      related: ['tokens-and-context-windows', 'prompt-engineering'],
      advanced: ['ai-hallucinations', 'responsible-ai'],
      nextFlashcards: ['tokens-and-context-windows', 'prompt-engineering']
    },
    quiz: [
      {
        id: 'llm-q1',
        question: 'Why did the Transformer architecture outperform earlier RNNs for training Large Language Models?',
        options: [
          'Transformers process all tokens in parallel using self-attention and capture long-range dependencies directly.',
          'Transformers use zero matrix multiplications.',
          'RNNs could not process English text at all.',
          'Transformers do not require positional encodings or embeddings.'
        ],
        correctIndex: 0,
        explanation: 'Self-attention removes the sequential step-by-step bottleneck of RNNs, enabling massive GPU parallelism and direct long-range context lookup.'
      },
      {
        id: 'llm-q2',
        question: 'What is "In-Context Learning"?',
        options: [
          'Retraining the entire neural network on a GPU cluster overnight',
          'Performing a new task by reading instructions or examples provided directly inside the prompt',
          'Deleting old chat logs from browser cookies',
          'Compressing JPEG images inside a Transformer'
        ],
        correctIndex: 1,
        explanation: 'LLMs adapt behavior on the fly using examples and instructions present in the current context window without weight updates.'
      },
      {
        id: 'llm-q3',
        question: 'Why do Transformers add positional encodings to token embeddings?',
        options: [
          'To translate text into binary HTML',
          'Because self-attention is permutation-invariant on its own and needs order information to distinguish "dog bites man" from "man bites dog"',
          'To encrypt API keys inside the model',
          'To shrink the vocabulary size to 10 words'
        ],
        correctIndex: 1,
        explanation: 'Without positional signals, parallel self-attention treats a sequence as an unordered bag of tokens.'
      },
      {
        id: 'llm-q4',
        question: 'What does the Softmax function at the final output layer of an LLM produce?',
        options: [
          'A probability distribution across every token in the model’s vocabulary',
          'A SQL execution plan',
          'A deterministic checksum of the prompt',
          'A visual image tensor'
        ],
        correctIndex: 0,
        explanation: 'Softmax converts raw logit scores into normalized probabilities summing to 1 across all candidate next tokens.'
      },
      {
        id: 'llm-q5',
        question: 'What is the purpose of causal masking during autoregressive LLM training?',
        options: [
          'To prevent a token from attending to future tokens that have not been generated yet',
          'To hide punctuation marks from the user',
          'To double the learning rate automatically',
          'To remove stop words from English'
        ],
        correctIndex: 0,
        explanation: 'Causal masking preserves the autoregressive property so predictions at position t depend only on positions <= t.'
      }
    ]
  }
];

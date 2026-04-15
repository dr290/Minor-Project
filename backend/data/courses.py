"""
SkillBridge — Static Course Dataset
Curated courses from freeCodeCamp, Kaggle, fast.ai, HuggingFace,
official docs, Microsoft Learn, Google Cloud, AWS, dbt, Astronomer.
No API key required.
"""

COURSE_DATASET = [
    # ── Python ──────────────────────────────────────────────
    {"title": "Scientific Computing with Python", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python/", "skills": ["python", "programming", "algorithms"], "domain": "programming", "difficulty": "beginner", "rating": 4.7, "duration_hrs": 40, "is_free": True},
    {"title": "Python for Everybody Specialization", "provider": "Coursera/UMich", "url": "https://www.coursera.org/specializations/python", "skills": ["python", "programming", "data structures"], "domain": "programming", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 32, "is_free": True},
    {"title": "Python Intermediate", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/python", "skills": ["python", "programming"], "domain": "programming", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 5, "is_free": True},
    {"title": "Automate the Boring Stuff with Python", "provider": "Udemy", "url": "https://www.udemy.com/course/automate/", "skills": ["python", "automation", "scripting"], "domain": "programming", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 20, "is_free": False},

    # ── Data Science ─────────────────────────────────────────
    {"title": "Data Analysis with Python", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/data-analysis-with-python/", "skills": ["data analysis", "pandas", "numpy", "python"], "domain": "data science", "difficulty": "beginner", "rating": 4.6, "duration_hrs": 30, "is_free": True},
    {"title": "Pandas — Kaggle Learn", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/pandas", "skills": ["pandas", "data wrangling", "python"], "domain": "data science", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 4, "is_free": True},
    {"title": "Data Cleaning", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/data-cleaning", "skills": ["data cleaning", "pandas", "data quality"], "domain": "data science", "difficulty": "intermediate", "rating": 4.5, "duration_hrs": 4, "is_free": True},
    {"title": "Data Visualization", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/data-visualization", "skills": ["data visualization", "matplotlib", "seaborn"], "domain": "data science", "difficulty": "beginner", "rating": 4.7, "duration_hrs": 4, "is_free": True},
    {"title": "Feature Engineering", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/feature-engineering", "skills": ["feature engineering", "machine learning", "pandas"], "domain": "data science", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 5, "is_free": True},
    {"title": "Applied Data Science with Python", "provider": "Coursera/UMich", "url": "https://www.coursera.org/specializations/data-science-python", "skills": ["python", "data science", "machine learning", "nlp"], "domain": "data science", "difficulty": "intermediate", "rating": 4.5, "duration_hrs": 60, "is_free": True},

    # ── Machine Learning ──────────────────────────────────────
    {"title": "Intro to Machine Learning", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/intro-to-machine-learning", "skills": ["machine learning", "scikit-learn", "decision trees"], "domain": "machine learning", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 3, "is_free": True},
    {"title": "Intermediate Machine Learning", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/intermediate-machine-learning", "skills": ["machine learning", "xgboost", "cross-validation", "pipelines"], "domain": "machine learning", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 4, "is_free": True},
    {"title": "Machine Learning Specialization", "provider": "Coursera/DeepLearning.AI", "url": "https://www.coursera.org/specializations/machine-learning-introduction", "skills": ["machine learning", "neural networks", "supervised learning", "unsupervised learning"], "domain": "machine learning", "difficulty": "intermediate", "rating": 4.9, "duration_hrs": 90, "is_free": True},
    {"title": "ML Explainability", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/machine-learning-explainability", "skills": ["machine learning", "shap", "model interpretability"], "domain": "machine learning", "difficulty": "intermediate", "rating": 4.5, "duration_hrs": 4, "is_free": True},

    # ── Deep Learning ─────────────────────────────────────────
    {"title": "Deep Learning Specialization", "provider": "Coursera/DeepLearning.AI", "url": "https://www.coursera.org/specializations/deep-learning", "skills": ["deep learning", "neural networks", "cnn", "rnn", "tensorflow"], "domain": "deep learning", "difficulty": "advanced", "rating": 4.9, "duration_hrs": 120, "is_free": True},
    {"title": "Practical Deep Learning — fast.ai", "provider": "fast.ai", "url": "https://course.fast.ai/", "skills": ["deep learning", "pytorch", "computer vision", "nlp"], "domain": "deep learning", "difficulty": "intermediate", "rating": 4.9, "duration_hrs": 40, "is_free": True},
    {"title": "PyTorch Official Tutorials", "provider": "PyTorch", "url": "https://pytorch.org/tutorials/", "skills": ["pytorch", "deep learning", "tensors"], "domain": "deep learning", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 20, "is_free": True},
    {"title": "TensorFlow Developer Certificate", "provider": "Coursera/DeepLearning.AI", "url": "https://www.coursera.org/professional-certificates/tensorflow-in-practice", "skills": ["tensorflow", "deep learning", "cnn", "nlp"], "domain": "deep learning", "difficulty": "advanced", "rating": 4.7, "duration_hrs": 80, "is_free": True},

    # ── NLP ───────────────────────────────────────────────────
    {"title": "HuggingFace NLP Course", "provider": "HuggingFace", "url": "https://huggingface.co/learn/nlp-course/", "skills": ["nlp", "transformers", "bert", "huggingface", "python"], "domain": "nlp", "difficulty": "intermediate", "rating": 4.9, "duration_hrs": 30, "is_free": True},
    {"title": "NLP Specialization", "provider": "Coursera/DeepLearning.AI", "url": "https://www.coursera.org/specializations/natural-language-processing", "skills": ["nlp", "sentiment analysis", "attention mechanism", "transformers"], "domain": "nlp", "difficulty": "advanced", "rating": 4.8, "duration_hrs": 100, "is_free": True},

    # ── SQL & Databases ───────────────────────────────────────
    {"title": "Relational Database — freeCodeCamp", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/relational-database/", "skills": ["sql", "postgresql", "databases", "bash"], "domain": "databases", "difficulty": "beginner", "rating": 4.7, "duration_hrs": 300, "is_free": True},
    {"title": "SQL — Kaggle Learn", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/intro-to-sql", "skills": ["sql", "bigquery", "databases"], "domain": "databases", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 3, "is_free": True},
    {"title": "Advanced SQL — Kaggle", "provider": "Kaggle Learn", "url": "https://www.kaggle.com/learn/advanced-sql", "skills": ["sql", "window functions", "nested queries", "bigquery"], "domain": "databases", "difficulty": "advanced", "rating": 4.7, "duration_hrs": 4, "is_free": True},
    {"title": "Advanced SQL — Mode Analytics", "provider": "Mode Analytics", "url": "https://mode.com/sql-tutorial/intro-to-advanced-sql/", "skills": ["sql", "analytics", "aggregations"], "domain": "databases", "difficulty": "advanced", "rating": 4.6, "duration_hrs": 8, "is_free": True},

    # ── Web Development ───────────────────────────────────────
    {"title": "Responsive Web Design", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/2022/responsive-web-design/", "skills": ["html", "css", "responsive design", "flexbox", "grid"], "domain": "web development", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 300, "is_free": True},
    {"title": "JavaScript Algorithms and Data Structures", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", "skills": ["javascript", "algorithms", "data structures", "es6"], "domain": "web development", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 300, "is_free": True},
    {"title": "Front End Development Libraries", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/front-end-development-libraries/", "skills": ["react", "redux", "bootstrap", "jquery"], "domain": "web development", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 300, "is_free": True},
    {"title": "The Odin Project — Full Stack", "provider": "The Odin Project", "url": "https://www.theodinproject.com/", "skills": ["html", "css", "javascript", "react", "nodejs", "databases"], "domain": "web development", "difficulty": "intermediate", "rating": 4.9, "duration_hrs": 500, "is_free": True},
    {"title": "Full Stack Open", "provider": "University of Helsinki", "url": "https://fullstackopen.com/en/", "skills": ["react", "nodejs", "express", "mongodb", "typescript", "graphql"], "domain": "web development", "difficulty": "advanced", "rating": 4.9, "duration_hrs": 300, "is_free": True},

    # ── MLOps & Data Engineering ──────────────────────────────
    {"title": "MLOps Zoomcamp", "provider": "DataTalksClub", "url": "https://github.com/DataTalksClub/mlops-zoomcamp", "skills": ["mlops", "docker", "kubernetes", "mlflow", "airflow"], "domain": "mlops", "difficulty": "advanced", "rating": 4.8, "duration_hrs": 60, "is_free": True},
    {"title": "Data Engineering Zoomcamp", "provider": "DataTalksClub", "url": "https://github.com/DataTalksClub/data-engineering-zoomcamp", "skills": ["data engineering", "spark", "airflow", "kafka", "dbt", "docker"], "domain": "data engineering", "difficulty": "advanced", "rating": 4.8, "duration_hrs": 80, "is_free": True},
    {"title": "dbt Fundamentals — Official", "provider": "dbt Labs", "url": "https://courses.getdbt.com/courses/fundamentals", "skills": ["dbt", "sql", "data modeling", "analytics engineering"], "domain": "data engineering", "difficulty": "intermediate", "rating": 4.8, "duration_hrs": 5, "is_free": True},
    {"title": "Apache Airflow Fundamentals", "provider": "Astronomer", "url": "https://academy.astronomer.io/astronomer-certification-apache-airflow-fundamentals-preparation", "skills": ["airflow", "data pipelines", "orchestration"], "domain": "data engineering", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 8, "is_free": True},

    # ── Cloud ─────────────────────────────────────────────────
    {"title": "AWS Cloud Practitioner Essentials", "provider": "AWS", "url": "https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/", "skills": ["aws", "cloud computing", "s3", "ec2", "iam"], "domain": "cloud", "difficulty": "beginner", "rating": 4.7, "duration_hrs": 6, "is_free": True},
    {"title": "Google Cloud Skills Boost", "provider": "Google Cloud", "url": "https://www.cloudskillsboost.google/", "skills": ["gcp", "bigquery", "cloud computing", "kubernetes", "tensorflow"], "domain": "cloud", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 40, "is_free": True},
    {"title": "Microsoft Azure Fundamentals", "provider": "Microsoft Learn", "url": "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/", "skills": ["azure", "cloud computing", "microsoft"], "domain": "cloud", "difficulty": "beginner", "rating": 4.6, "duration_hrs": 6, "is_free": True},

    # ── DevOps & Docker ───────────────────────────────────────
    {"title": "Docker for Beginners — Play with Docker", "provider": "Docker Official", "url": "https://training.play-with-docker.com/", "skills": ["docker", "containers", "devops"], "domain": "devops", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 4, "is_free": True},
    {"title": "Kubernetes Basics", "provider": "Kubernetes Official", "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/", "skills": ["kubernetes", "containers", "orchestration", "devops"], "domain": "devops", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 5, "is_free": True},
    {"title": "Git & GitHub — freeCodeCamp", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/news/git-and-github-for-beginners/", "skills": ["git", "github", "version control"], "domain": "devops", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 2, "is_free": True},
    {"title": "Linux Command Line", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/news/the-linux-commands-handbook/", "skills": ["linux", "bash", "command line", "scripting"], "domain": "devops", "difficulty": "beginner", "rating": 4.7, "duration_hrs": 6, "is_free": True},

    # ── Statistics & Math ──────────────────────────────────────
    {"title": "Statistics and Probability — Khan Academy", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/statistics-probability", "skills": ["statistics", "probability", "hypothesis testing"], "domain": "mathematics", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 40, "is_free": True},
    {"title": "Linear Algebra — Khan Academy", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/linear-algebra", "skills": ["linear algebra", "vectors", "matrices"], "domain": "mathematics", "difficulty": "intermediate", "rating": 4.7, "duration_hrs": 30, "is_free": True},
    {"title": "Mathematics for Machine Learning", "provider": "Coursera/Imperial", "url": "https://www.coursera.org/specializations/mathematics-machine-learning", "skills": ["linear algebra", "calculus", "statistics", "machine learning"], "domain": "mathematics", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 60, "is_free": True},

    # ── Cybersecurity ──────────────────────────────────────────
    {"title": "Information Security — freeCodeCamp", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn/information-security/", "skills": ["cybersecurity", "penetration testing", "information security"], "domain": "cybersecurity", "difficulty": "intermediate", "rating": 4.6, "duration_hrs": 300, "is_free": True},
    {"title": "Google Cybersecurity Certificate", "provider": "Coursera/Google", "url": "https://www.coursera.org/professional-certificates/google-cybersecurity", "skills": ["cybersecurity", "siem", "network security", "linux"], "domain": "cybersecurity", "difficulty": "beginner", "rating": 4.8, "duration_hrs": 180, "is_free": True},

    # ── Interview Prep ─────────────────────────────────────────
    {"title": "Coding Interview University", "provider": "GitHub/jwasham", "url": "https://github.com/jwasham/coding-interview-university", "skills": ["algorithms", "data structures", "system design", "interview prep"], "domain": "interview prep", "difficulty": "advanced", "rating": 4.9, "duration_hrs": 200, "is_free": True},
    {"title": "LeetCode Problem Solving", "provider": "LeetCode", "url": "https://leetcode.com/", "skills": ["algorithms", "data structures", "coding", "interview prep"], "domain": "interview prep", "difficulty": "intermediate", "rating": 4.8, "duration_hrs": 100, "is_free": True},
    {"title": "HackerRank — Problem Solving", "provider": "HackerRank", "url": "https://www.hackerrank.com/domains/algorithms", "skills": ["algorithms", "data structures", "sql", "python"], "domain": "interview prep", "difficulty": "intermediate", "rating": 4.5, "duration_hrs": 50, "is_free": True},
]

# ── Role → Required Skills Map ────────────────────────────────
ROLE_SKILL_MAP = {
    "Data Scientist": {
        "required": ["python", "statistics", "machine learning", "data analysis", "pandas", "numpy", "data visualization", "sql"],
        "advanced": ["deep learning", "nlp", "feature engineering", "tensorflow", "pytorch"],
    },
    "ML Engineer": {
        "required": ["python", "machine learning", "scikit-learn", "deep learning", "docker", "mlops", "git"],
        "advanced": ["kubernetes", "airflow", "pytorch", "tensorflow", "model deployment"],
    },
    "Data Analyst": {
        "required": ["sql", "data analysis", "excel", "data visualization", "statistics", "python", "pandas"],
        "advanced": ["tableau", "power bi", "advanced sql", "a/b testing"],
    },
    "Data Engineer": {
        "required": ["python", "sql", "data pipelines", "airflow", "spark", "docker", "git"],
        "advanced": ["kafka", "kubernetes", "dbt", "data warehousing", "cloud computing"],
    },
    "Web Developer": {
        "required": ["html", "css", "javascript", "react", "git", "responsive design"],
        "advanced": ["nodejs", "typescript", "databases", "rest apis", "testing"],
    },
    "Full Stack Developer": {
        "required": ["html", "css", "javascript", "react", "nodejs", "databases", "git", "rest apis"],
        "advanced": ["typescript", "docker", "cloud computing", "graphql", "testing"],
    },
    "DevOps Engineer": {
        "required": ["linux", "bash", "docker", "kubernetes", "git", "ci/cd", "cloud computing"],
        "advanced": ["terraform", "ansible", "monitoring", "security", "networking"],
    },
    "Cybersecurity Analyst": {
        "required": ["networking", "linux", "cybersecurity", "information security", "python"],
        "advanced": ["penetration testing", "siem", "forensics", "cloud security"],
    },
    "Backend Developer": {
        "required": ["python", "databases", "rest apis", "git", "sql", "algorithms"],
        "advanced": ["docker", "caching", "message queues", "microservices", "cloud computing"],
    },
    "AI Engineer": {
        "required": ["python", "machine learning", "deep learning", "nlp", "pytorch", "tensorflow"],
        "advanced": ["transformers", "llm fine-tuning", "mlops", "vector databases", "rag"],
    },
}

# ── Quiz question bank per skill ──────────────────────────────
QUIZ_BANK = {
    "python": [
        {"q": "What is a Python decorator?", "options": ["A function that modifies another function", "A Python data type", "A loop structure", "A class method"], "answer": 0},
        {"q": "Which data structure uses LIFO order?", "options": ["Queue", "Stack", "List", "Dictionary"], "answer": 1},
        {"q": "What does 'self' refer to in a Python class?", "options": ["The class itself", "The instance of the class", "The parent class", "A global variable"], "answer": 1},
        {"q": "What is list comprehension in Python?", "options": ["A way to sort lists", "A concise way to create lists", "A method to copy lists", "A function to merge lists"], "answer": 1},
        {"q": "What is the output of len([1,[2,3],4])?", "options": ["4", "3", "2", "5"], "answer": 1},
    ],
    "machine learning": [
        {"q": "What is overfitting?", "options": ["Model performs well on training but poorly on test data", "Model performs well on all data", "Model has too few parameters", "Model uses too little data"], "answer": 0},
        {"q": "Which algorithm is used for classification?", "options": ["Linear regression", "K-means", "Random forest", "PCA"], "answer": 2},
        {"q": "What is cross-validation?", "options": ["A technique to validate neural networks", "A resampling method to evaluate model performance", "A method to cross-train two models", "A type of regularization"], "answer": 1},
        {"q": "What does regularization prevent?", "options": ["Underfitting", "Overfitting", "Slow training", "Data leakage"], "answer": 1},
        {"q": "What is a confusion matrix?", "options": ["A matrix showing model confusion", "A table showing TP, TN, FP, FN", "A visualization of features", "A type of neural network layer"], "answer": 1},
    ],
    "sql": [
        {"q": "What does SELECT DISTINCT do?", "options": ["Selects all rows", "Selects unique rows", "Selects random rows", "Selects first row"], "answer": 1},
        {"q": "Which JOIN returns all rows from both tables?", "options": ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], "answer": 3},
        {"q": "What is a PRIMARY KEY?", "options": ["Any column in a table", "A unique identifier for each row", "A foreign table reference", "An index"], "answer": 1},
        {"q": "What does GROUP BY do?", "options": ["Sorts results", "Groups rows by column values", "Filters rows", "Joins tables"], "answer": 1},
        {"q": "What is the purpose of HAVING clause?", "options": ["Filter rows before grouping", "Filter groups after GROUP BY", "Sort the result", "Join tables"], "answer": 1},
    ],
    "deep learning": [
        {"q": "What is a neural network activation function?", "options": ["A weight initialization method", "A function deciding neuron output", "A learning rate scheduler", "A loss function"], "answer": 1},
        {"q": "What does backpropagation compute?", "options": ["Forward pass outputs", "Gradients for weight updates", "Loss function values", "Batch sizes"], "answer": 1},
        {"q": "What is dropout in neural networks?", "options": ["Removing neurons during training randomly", "Reducing learning rate", "Removing layers", "A type of activation"], "answer": 0},
        {"q": "Which architecture is best for image classification?", "options": ["RNN", "LSTM", "CNN", "Transformer"], "answer": 2},
        {"q": "What is batch normalization?", "options": ["Normalizing input data", "Normalizing layer inputs to stabilize training", "Reducing batch size", "A regularization technique"], "answer": 1},
    ],
    "javascript": [
        {"q": "What is 'undefined' in JavaScript?", "options": ["A declared variable with no value", "An error type", "A null value", "An empty string"], "answer": 0},
        {"q": "What does '===' check in JS?", "options": ["Only value equality", "Type and value equality", "Reference equality", "Object equality"], "answer": 1},
        {"q": "What is a Promise?", "options": ["A variable type", "An object representing eventual async result", "A loop construct", "A class declaration"], "answer": 1},
        {"q": "What is event bubbling?", "options": ["Events fire from child to parent", "Events fire from parent to child", "Events are cancelled", "Events are queued"], "answer": 0},
        {"q": "What is 'this' in an arrow function?", "options": ["The function itself", "The global object", "Inherited from enclosing scope", "Undefined"], "answer": 2},
    ],
    "docker": [
        {"q": "What is a Docker container?", "options": ["A virtual machine", "A lightweight isolated process", "A storage unit", "A network"], "answer": 1},
        {"q": "What is a Dockerfile?", "options": ["A running container", "A script to build a Docker image", "A docker log file", "A container registry"], "answer": 1},
        {"q": "What does docker-compose do?", "options": ["Build single containers", "Define and run multi-container apps", "Push images to registry", "Monitor containers"], "answer": 1},
        {"q": "What is a Docker image?", "options": ["A running container", "A read-only template to create containers", "A network bridge", "A data volume"], "answer": 1},
        {"q": "What flag exposes a port in docker run?", "options": ["-v", "-e", "-p", "-d"], "answer": 2},
    ],
    "statistics": [
        {"q": "What is the Central Limit Theorem?", "options": ["Mean equals median", "Sample means approach normal distribution as n increases", "All data is normally distributed", "Variance equals standard deviation"], "answer": 1},
        {"q": "What is a p-value?", "options": ["Probability of the null hypothesis being true", "Probability of observing results given null hypothesis is true", "Statistical power", "Effect size"], "answer": 1},
        {"q": "What is standard deviation?", "options": ["Mean of the data", "Measure of data spread", "Maximum minus minimum", "Sum of all values"], "answer": 1},
        {"q": "What is Type I error?", "options": ["False negative", "False positive (rejecting true null hypothesis)", "Correct rejection", "Correct acceptance"], "answer": 1},
        {"q": "What is Pearson correlation?", "options": ["Measures non-linear relationship", "Measures linear relationship between two variables", "A regression coefficient", "A distance metric"], "answer": 1},
    ],
}

def get_quiz_for_skill(skill: str) -> list:
    skill_lower = skill.lower()
    for key in QUIZ_BANK:
        if key in skill_lower or skill_lower in key:
            return QUIZ_BANK[key]
    # Generic fallback
    return [
        {"q": f"What is the primary purpose of {skill}?", "options": ["Data storage", "Solving domain problems efficiently", "Network communication", "UI design"], "answer": 1},
        {"q": f"Which is a best practice when learning {skill}?", "options": ["Skip documentation", "Practice with projects", "Only watch videos", "Memorize syntax"], "answer": 1},
        {"q": f"What makes {skill} important in the industry?", "options": ["It is rarely used", "High demand and wide applicability", "It is only academic", "Limited to one domain"], "answer": 1},
    ]

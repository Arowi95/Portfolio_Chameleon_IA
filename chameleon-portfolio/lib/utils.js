import { clsx } from "clsx";

export function cn(...inputs) {
  return clsx(inputs);
}

/**
 * Mapea el nombre de una tecnología a su clase CSS de color.
 * Para añadir nuevas tecnologías, agrégalas aquí.
 */
const TAG_CLASS_MAP = {
  // Azul — Python y librerías core
  Python:       "tag-python",
  NumPy:        "tag-numpy",
  SciPy:        "tag-scipy",

  // Coral — Deep Learning
  TensorFlow:   "tag-tensorflow",
  Keras:        "tag-keras",
  PyTorch:      "tag-pytorch",

  // Rosa — NLP y LLMs
  HuggingFace:  "tag-huggingface",
  BERT:         "tag-bert",
  LangChain:    "tag-langchain",
  Transformers: "tag-transformers",
  OpenAI:       "tag-openai",
  Anthropic:    "tag-anthropic",

  // Verde esmeralda — Infraestructura / DevOps
  FastAPI:          "tag-fastapi",
  Docker:           "tag-docker",
  AWS:              "tag-aws",
  "GitHub Actions": "tag-githubactions",
  Flask:            "tag-flask",
  Kubernetes:       "tag-kubernetes",
  GCP:              "tag-gcp",
  Azure:            "tag-azure",

  // Verde lima — ML clásico
  XGBoost:   "tag-xgboost",
  SHAP:      "tag-shap",
  SKLearn:   "tag-sklearn",
  LightGBM:  "tag-lightgbm",
  CatBoost:  "tag-catboost",

  // Ámbar — Visualización
  Streamlit:  "tag-streamlit",
  Plotly:     "tag-plotly",
  Grafana:    "tag-grafana",
  Jupyter:    "tag-jupyter",
  Seaborn:    "tag-seaborn",
  Matplotlib: "tag-matplotlib",
  Dash:       "tag-dash",

  // Púrpura — Datos
  Pandas:  "tag-pandas",
  Dask:    "tag-dask",
  Polars:  "tag-polars",
  Spark:   "tag-spark",
  SQL:     "tag-sql",

  // Gris — Herramientas de gestión / misc
  MLflow:   "tag-mlflow",
  Kedro:    "tag-kedro",
  ChromaDB: "tag-chromadb",
  Airflow:  "tag-airflow",
  Prefect:  "tag-prefect",
  DVC:      "tag-dvc",
  WandB:    "tag-wandb",
};

export function getTechTagClass(techName) {
  return TAG_CLASS_MAP[techName] ?? "tag-default";
}
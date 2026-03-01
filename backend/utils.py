import joblib
import json
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

class ModelContainer:
    def __init__(self):
        self.stage1_model = None
        self.stage2_model = None
        self.stage2_label_encoder = None
        self.feature_columns = None
        self.ontology = None

    def load_all(self):
        try:
            self.stage1_model = joblib.load(BASE_DIR / "cbc_stage1_model.joblib")
            self.stage2_model = joblib.load(BASE_DIR / "cbc_stage2_model.joblib")
            self.stage2_label_encoder = joblib.load(BASE_DIR / "cbc_stage2_label_encoder.joblib")
            self.feature_columns = joblib.load(BASE_DIR / "cbc_feature_columns.joblib")
            
            with open(BASE_DIR / "medical_ontology.json", "r") as f:
                self.ontology = json.load(f)
                
            print("Successfully loaded all models and ontology.")
        except Exception as e:
            print(f"Error loading models: {e}")
            raise e

models = ModelContainer()

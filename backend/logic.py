import pandas as pd
from utils import models
from schemas import CBCInput, AnalysisResponse, OntologyData
import traceback

def run_diagnosis(data: CBCInput) -> AnalysisResponse:
    try:
        # Pre-processing: Prepare input for the model
        input_dict = data.model_dump()
        # The model expects features in a specific order:
        # ['wbc', 'rbc', 'hemoglobin', 'hematocrit', 'mcv', 'mch', 'mchc', 'platelets', 
        #  'lymp_pct', 'neut_pct', 'lymp_abs', 'neut_abs', 'pdw', 'pct', 'mono_abs', 
        #  'baso_abs', 'eos_abs']
        
        # Mapping frontend names to model names if necessary
        # Based on feature_columns output: hemoglobin is 'hemoglobin' (Pydantic has it same)
        
        df = pd.DataFrame([input_dict])
        df = df[models.feature_columns]

        # STAGE 1: CBC Related Check
        is_cbc = models.stage1_model.predict(df)[0]
        if not is_cbc:
            return AnalysisResponse(
                status="error",
                stage="stage1",
                message="Input data is not recognized as a valid CBC blood report pattern."
            )

        # STAGE 2: Condition Prediction
        prediction_idx = models.stage2_model.predict(df)[0]
        condition_name = models.stage2_label_encoder.inverse_transform([prediction_idx])[0]

        # STAGE 3: Ontology Verification & Enrichment
        ontology_data = None
        verification_status = "unverified"
        verification_details = []

        if models.ontology and "cbc_related" in models.ontology:
            if condition_name in models.ontology["cbc_related"]:
                raw_ont = models.ontology["cbc_related"][condition_name]
                ontology_data = OntologyData(**raw_ont)
                
                # Perform Verification against pattern_rules
                matches = 0
                total_rules = len(raw_ont.get("pattern_rules", []))
                
                for rule in raw_ont.get("pattern_rules", []):
                    feature = rule["feature"]
                    direction = rule["direction"]
                    # Map feature name to input data
                    # (Note: ontology uses 'hgb', pydantic uses 'hemoglobin')
                    val = input_dict.get(feature) if feature in input_dict else input_dict.get("hemoglobin" if feature == "hgb" else feature)
                    
                    if val is not None:
                        is_match = False
                        # Simple rule evaluation
                        if direction == "low" and val < 12: is_match = True # Simplified thresholds
                        elif direction == "high" and val > 11: is_match = True # Simplified
                        elif direction == "normal": is_match = True # Logic here can be more complex
                        
                        if is_match:
                            matches += 1
                            verification_details.append(f"Rule for {feature} ({direction}) satisfied.")
                        else:
                            verification_details.append(f"Rule for {feature} ({direction}) NOT satisfied. Value: {val}")

                if total_rules > 0:
                    score = matches / total_rules
                    verification_status = "verified" if score > 0.5 else "caution"
            else:
                print(f"Condition {condition_name} not found in ontology.")

        return AnalysisResponse(
            status="success",
            prediction=condition_name,
            ontology_data=ontology_data,
            message=f"Verification: {verification_status}. " + " | ".join(verification_details[:2])
        )

    except Exception as e:
        print(f"Error in diagnosis logic: {e}")
        traceback.print_exc()
        return AnalysisResponse(
            status="error",
            stage="stage2",
            message=f"An internal error occurred during analysis: {str(e)}"
        )

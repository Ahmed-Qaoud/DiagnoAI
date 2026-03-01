from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class CBCInput(BaseModel):
    wbc: float = Field(..., description="White Blood Cell count")
    rbc: float = Field(..., description="Red Blood Cell count")
    hemoglobin: float = Field(..., description="Hemoglobin level")
    hematocrit: float = Field(..., description="Hematocrit percentage")
    mcv: float = Field(..., description="Mean Corpuscular Volume")
    mch: float = Field(..., description="Mean Corpuscular Hemoglobin")
    mchc: float = Field(..., description="Mean Corpuscular Hemoglobin Concentration")
    platelets: float = Field(..., description="Platelet count")
    lymp_pct: float = Field(..., description="Lymphocyte percentage")
    neut_pct: float = Field(..., description="Neutrophil percentage")
    lymp_abs: float = Field(..., description="Lymphocyte absolute count")
    neut_abs: float = Field(..., description="Neutrophil absolute count")
    pdw: float = Field(..., description="Platelet Distribution Width")
    pct: float = Field(..., description="Plateletcrit")
    mono_abs: float = Field(..., description="Monocyte absolute count")
    baso_abs: float = Field(..., description="Basophil absolute count")
    eos_abs: float = Field(..., description="Eosinophil absolute count")

class OntologyData(BaseModel):
    keywords: List[str]
    pattern_rules: List[Dict[str, str]]
    likely_causes: List[Dict[str, str]]
    confirmatory_tests: List[Dict[str, Any]]
    suggested_specialty: Dict[str, str]
    red_flags: List[str]

class AnalysisResponse(BaseModel):
    status: str
    prediction: Optional[str] = None
    ontology_data: Optional[OntologyData] = None
    stage: Optional[str] = None
    message: Optional[str] = None

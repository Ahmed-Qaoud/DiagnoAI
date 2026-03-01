from schemas import CBCInput

# Reference ranges for basic validation (can be expanded)
REFERENCE_RANGES = {
    "wbc": (3.5, 11.0),
    "rbc": (3.8, 5.8),
    "hemoglobin": (11.5, 17.5),
    "hematocrit": (34.0, 52.0),
    "mcv": (80.0, 100.0),
    "platelets": (150, 450),
}

def validate_cbc_data(data: CBCInput):
    """
    Performs range checks and basic sanity checks on input data.
    """
    # 1. Type check is already handled by Pydantic (CBCInput)
    
    # 2. Check for suspicious zero or negative values
    data_dict = data.model_dump()
    for field, value in data_dict.items():
        if value < 0:
            return False, f"Value for {field} cannot be negative."
        if value == 0 and field in ["rbc", "hemoglobin", "wbc", "platelets"]:
            return False, f"Critical field {field} cannot be zero."

    # 3. Basic range sanity checks (to catch extreme outliers that might break models)
    if data.hemoglobin > 30 or data.hemoglobin < 2:
        return False, "Hemoglobin value is physiologically improbable."
    
    if data.wbc > 500 or data.wbc < 0.1:
        return False, "WBC count is physiologically improbable."

    return True, "Success"

import requests
import json

url = "http://127.0.0.1:8000/api/analyze"

data = {
    "hemoglobin": 12.5,
    "wbc": 6.1,
    "rbc": 4.5,
    "hematocrit": 38.0,
    "mcv": 90.0,
    "mch": 30.0,
    "mchc": 33.0,
    "platelets": 250,
    "lymp_pct": 30.0,
    "neut_pct": 60.0,
    "lymp_abs": 1.8,
    "neut_abs": 3.7,
    "pdw": 12.0,
    "pct": 0.2,
    "mono_abs": 0.3,
    "baso_abs": 0.05,
    "eos_abs": 0.2
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print("Analysis Result:")
        print(json.dumps(response.json(), indent=2))
    else:
        print(f"Error: {response.text}")
except Exception as e:
    print(f"Connection Error: {e}")
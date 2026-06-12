from fastapi import APIRouter

router = APIRouter()


@router.get("/ai-assistant")
def ai_assistant(symptom: str):

    suggestions = {
        "fever": {
            "advice": "Drink fluids and take adequate rest.",
            "doctor": "General Physician",
            "severity": "Medium"
        },

        "headache": {
            "advice": "Stay hydrated and get proper sleep.",
            "doctor": "Neurologist",
            "severity": "Low"
        },

        "cough": {
            "advice": "Drink warm fluids and avoid cold foods.",
            "doctor": "Pulmonologist",
            "severity": "Low"
        },

        "cold": {
            "advice": "Rest well and increase fluid intake.",
            "doctor": "General Physician",
            "severity": "Low"
        },

        "stomach pain": {
            "advice": "Avoid oily foods and monitor symptoms.",
            "doctor": "Gastroenterologist",
            "severity": "Medium"
        },

        "chest pain": {
            "advice": "Seek immediate medical attention.",
            "doctor": "Cardiologist",
            "severity": "Critical"
        }
    }

    result = suggestions.get(
        symptom.lower()
    )

    if result:
        return {
            "symptom": symptom,
            "advice": result["advice"],
            "recommended_doctor": result["doctor"],
            "severity": result["severity"]
        }

    return {
        "symptom": symptom,
        "advice": "Please consult a healthcare professional.",
        "recommended_doctor": "General Physician",
        "severity": "Unknown"
    }

@router.get("/health-faq")
def health_faq(question: str):

    faqs = {
        "what is fever":
            "Fever is a temporary increase in body temperature caused by infection or illness.",

        "how to reduce fever":
            "Drink plenty of fluids, rest well, and consult a doctor if fever persists.",

        "what causes headache":
            "Headaches can be caused by stress, dehydration, lack of sleep, or medical conditions.",

        "how to prevent cold":
            "Wash hands regularly, maintain hygiene, and boost immunity with healthy food.",

        "what is blood pressure":
            "Blood pressure is the force of blood pushing against artery walls."
    }

    answer = faqs.get(
        question.lower(),
        "FAQ not available. Please consult a healthcare professional."
    )

    return {
        "question": question,
        "answer": answer
    }


@router.get("/appointment-recommendation")
def appointment_recommendation(symptom: str):

    recommendations = {
        "fever": "Schedule an appointment within 1-2 days.",
        "headache": "Schedule an appointment if symptoms persist for more than 24 hours.",
        "cough": "Schedule an appointment if cough lasts more than one week.",
        "cold": "Home care is usually sufficient. Visit doctor if symptoms worsen.",
        "stomach pain": "Schedule an appointment within 24 hours.",
        "chest pain": "Seek immediate emergency medical attention."
    }

    return {
        "symptom": symptom,
        "recommendation": recommendations.get(
            symptom.lower(),
            "Consult a healthcare professional for evaluation."
        )
    }

@router.get("/doctor-suggestion")
def doctor_suggestion(symptom: str):

    doctors = {
        "fever": "General Physician",
        "headache": "Neurologist",
        "cough": "Pulmonologist",
        "cold": "General Physician",
        "stomach pain": "Gastroenterologist",
        "chest pain": "Cardiologist"
    }

    return {
        "symptom": symptom,
        "recommended_doctor": doctors.get(
            symptom.lower(),
            "General Physician"
        )
    }

@router.get("/medication-assistance")
def medication_assistance(symptom: str):

    medications = {
        "fever":
            "Paracetamol may help reduce fever. Follow doctor's advice.",

        "headache":
            "Pain relievers may help. Stay hydrated and rest.",

        "cough":
            "Cough syrups and warm fluids may help.",

        "cold":
            "Steam inhalation and rest may help recovery.",

        "stomach pain":
            "Avoid spicy food and consult a doctor if pain persists.",

        "chest pain":
            "Do not self-medicate. Seek emergency medical attention immediately."
    }

    return {
        "symptom": symptom,
        "medication_guidance": medications.get(
            symptom.lower(),
            "Please consult a healthcare professional before taking medication."
        )
    }
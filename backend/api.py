from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import sys

# Update path to allow imports from src
sys.path.append(os.path.join(os.path.dirname(__file__), 'src'))
from indian_family_small_business_financial_advisor.crew import IndianFamilySmallBusinessFinancialAdvisorCrew

load_dotenv()

app = FastAPI(title="AI Money Mentor Core Engine", description="CrewAI Financial Advisor API")

class FinancialProfile(BaseModel):
    monthly_income: str = "150000"
    monthly_expenses: str = "80000"
    current_savings: str = "500000"
    age: str = "35"
    annual_deductions: str = "150000"
    monthly_savings: str = "70000"
    retirement_age: str = "55"
    lifestyle_cost: str = "1000000"
    portfolio_holdings: str = "Stocks, FDs, Mutual Funds"
    total_portfolio_value: str = "2400000"
    business_revenue: str = "200000"
    personal_income: str = "150000"
    combined_expenses: str = "120000"
    business_type: str = "Retail"

@app.get("/")
def health_check():
    return {"status": "Agent Backend is Running!"}

@app.post("/api/analyze")
def run_financial_analysis(profile: FinancialProfile):
    try:
        # Check if API key exists. Defaulting to OPENAI_API_KEY as standard for CrewAI.
        if not os.environ.get("OPENAI_API_KEY") and not os.environ.get("GEMINI_API_KEY"):
            raise HTTPException(status_code=500, detail="LLM API Key missing from environment. Please set OPENAI_API_KEY or GEMINI_API_KEY.")
        
        inputs = profile.dict()
        crew = IndianFamilySmallBusinessFinancialAdvisorCrew().crew()
        result = crew.kickoff(inputs=inputs)
        
        return {
            "status": "success",
            "report": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    # Make sure to run with: uvicorn api:app --reload --port 8000
    uvicorn.run(app, host="0.0.0.0", port=8000)

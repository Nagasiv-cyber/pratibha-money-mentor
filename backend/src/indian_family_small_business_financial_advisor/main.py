#!/usr/bin/env python
import sys
from indian_family_small_business_financial_advisor.crew import IndianFamilySmallBusinessFinancialAdvisorCrew

# This main file is intended to be a way for your to run your
# crew locally, so refrain from adding unnecessary logic into this file.
# Replace with inputs you want to test with, it will automatically
# interpolate any tasks and agents information

def run():
    """
    Run the crew.
    """
    inputs = {
        'monthly_income': 'sample_value',
        'monthly_expenses': 'sample_value',
        'current_savings': 'sample_value',
        'age': 'sample_value',
        'annual_deductions': 'sample_value',
        'monthly_savings': 'sample_value',
        'retirement_age': 'sample_value',
        'lifestyle_cost': 'sample_value',
        'portfolio_holdings': 'sample_value',
        'total_portfolio_value': 'sample_value',
        'business_revenue': 'sample_value',
        'personal_income': 'sample_value',
        'combined_expenses': 'sample_value',
        'business_type': 'sample_value'
    }
    IndianFamilySmallBusinessFinancialAdvisorCrew().crew().kickoff(inputs=inputs)


def train():
    """
    Train the crew for a given number of iterations.
    """
    inputs = {
        'monthly_income': 'sample_value',
        'monthly_expenses': 'sample_value',
        'current_savings': 'sample_value',
        'age': 'sample_value',
        'annual_deductions': 'sample_value',
        'monthly_savings': 'sample_value',
        'retirement_age': 'sample_value',
        'lifestyle_cost': 'sample_value',
        'portfolio_holdings': 'sample_value',
        'total_portfolio_value': 'sample_value',
        'business_revenue': 'sample_value',
        'personal_income': 'sample_value',
        'combined_expenses': 'sample_value',
        'business_type': 'sample_value'
    }
    try:
        IndianFamilySmallBusinessFinancialAdvisorCrew().crew().train(n_iterations=int(sys.argv[1]), filename=sys.argv[2], inputs=inputs)

    except Exception as e:
        raise Exception(f"An error occurred while training the crew: {e}")

def replay():
    """
    Replay the crew execution from a specific task.
    """
    try:
        IndianFamilySmallBusinessFinancialAdvisorCrew().crew().replay(task_id=sys.argv[1])

    except Exception as e:
        raise Exception(f"An error occurred while replaying the crew: {e}")

def test():
    """
    Test the crew execution and returns the results.
    """
    inputs = {
        'monthly_income': 'sample_value',
        'monthly_expenses': 'sample_value',
        'current_savings': 'sample_value',
        'age': 'sample_value',
        'annual_deductions': 'sample_value',
        'monthly_savings': 'sample_value',
        'retirement_age': 'sample_value',
        'lifestyle_cost': 'sample_value',
        'portfolio_holdings': 'sample_value',
        'total_portfolio_value': 'sample_value',
        'business_revenue': 'sample_value',
        'personal_income': 'sample_value',
        'combined_expenses': 'sample_value',
        'business_type': 'sample_value'
    }
    try:
        IndianFamilySmallBusinessFinancialAdvisorCrew().crew().test(n_iterations=int(sys.argv[1]), openai_model_name=sys.argv[2], inputs=inputs)

    except Exception as e:
        raise Exception(f"An error occurred while testing the crew: {e}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: main.py <command> [<args>]")
        sys.exit(1)

    command = sys.argv[1]
    if command == "run":
        run()
    elif command == "train":
        train()
    elif command == "replay":
        replay()
    elif command == "test":
        test()
    else:
        print(f"Unknown command: {command}")
        sys.exit(1)

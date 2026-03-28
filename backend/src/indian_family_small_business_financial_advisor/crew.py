import os

from crewai import LLM
from crewai import Agent, Crew, Process, Task
from crewai.project import CrewBase, agent, crew, task
from crewai_tools import (
	SerperDevTool
)





@CrewBase
class IndianFamilySmallBusinessFinancialAdvisorCrew:
    """IndianFamilySmallBusinessFinancialAdvisor crew"""

    
    @agent
    def indian_financial_analyst(self) -> Agent:
        
        return Agent(
            config=self.agents_config["indian_financial_analyst"],
            
            
            tools=[				SerperDevTool()],
            reasoning=False,
            max_reasoning_attempts=None,
            inject_date=True,
            allow_delegation=False,
            max_iter=25,
            max_rpm=None,
            
            
            max_execution_time=None,
            llm=LLM(
                model="anthropic/claude-3-5-sonnet-20241022",
                temperature=0.7,
                
            ),
            
        )
    
    @agent
    def indian_retirement_planner(self) -> Agent:
        
        return Agent(
            config=self.agents_config["indian_retirement_planner"],
            
            
            tools=[				SerperDevTool()],
            reasoning=False,
            max_reasoning_attempts=None,
            inject_date=True,
            allow_delegation=False,
            max_iter=25,
            max_rpm=None,
            
            
            max_execution_time=None,
            llm=LLM(
                model="anthropic/claude-3-5-sonnet-20241022",
                temperature=0.7,
                
            ),
            
        )
    
    @agent
    def indian_investment_advisor(self) -> Agent:
        
        return Agent(
            config=self.agents_config["indian_investment_advisor"],
            
            
            tools=[				SerperDevTool()],
            reasoning=False,
            max_reasoning_attempts=None,
            inject_date=True,
            allow_delegation=False,
            max_iter=25,
            max_rpm=None,
            
            
            max_execution_time=None,
            llm=LLM(
                model="anthropic/claude-3-5-sonnet-20241022",
                temperature=0.7,
                
            ),
            
        )
    
    @agent
    def indian_small_business_financial_advisor(self) -> Agent:
        
        return Agent(
            config=self.agents_config["indian_small_business_financial_advisor"],
            
            
            tools=[				SerperDevTool()],
            reasoning=False,
            max_reasoning_attempts=None,
            inject_date=True,
            allow_delegation=False,
            max_iter=25,
            max_rpm=None,
            
            
            max_execution_time=None,
            llm=LLM(
                model="anthropic/claude-3-5-sonnet-20241022",
                temperature=0.7,
                
            ),
            
        )
    

    
    @task
    def comprehensive_financial_health_analysis(self) -> Task:
        return Task(
            config=self.tasks_config["comprehensive_financial_health_analysis"],
            markdown=False,
            
            
        )
    
    @task
    def fire_retirement_planning(self) -> Task:
        return Task(
            config=self.tasks_config["fire_retirement_planning"],
            markdown=False,
            
            
        )
    
    @task
    def investment_portfolio_analysis(self) -> Task:
        return Task(
            config=self.tasks_config["investment_portfolio_analysis"],
            markdown=False,
            
            
        )
    
    @task
    def small_business_financial_optimization(self) -> Task:
        return Task(
            config=self.tasks_config["small_business_financial_optimization"],
            markdown=False,
            
            
        )
    
    @task
    def complete_financial_analysis_report(self) -> Task:
        return Task(
            config=self.tasks_config["complete_financial_analysis_report"],
            markdown=False,
            
            
        )
    

    @crew
    def crew(self) -> Crew:
        """Creates the IndianFamilySmallBusinessFinancialAdvisor crew"""
        return Crew(
            agents=self.agents,  # Automatically created by the @agent decorator
            tasks=self.tasks,  # Automatically created by the @task decorator
            process=Process.sequential,
            verbose=True,
            chat_llm=LLM(model="anthropic/claude-3-5-sonnet-20241022"),
        )



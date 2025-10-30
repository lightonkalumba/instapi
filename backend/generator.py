"""
Claude API Integration
Generates FastAPI code from natural language descriptions
"""

import os
from anthropic import Anthropic
from typing import Dict, Optional
import json

class APIGenerator:
    def __init__(self, api_key: Optional[str] = None):
        """Initialize the Claude API client"""
        self.api_key = api_key or os.getenv("ANTHROPIC_API_KEY")
        if not self.api_key:
            raise ValueError("ANTHROPIC_API_KEY not found in environment variables")

        self.client = Anthropic(api_key=self.api_key)
        self.model = "claude-3-5-sonnet-20241022"

    def generate_api_code(self, description: str) -> Dict[str, str]:
        """
        Generate FastAPI code from a natural language description

        Args:
            description: Natural language description of the API

        Returns:
            Dict containing 'code', 'endpoint_name', and 'description'
        """

        prompt = f"""You are an expert Python developer. Generate a complete, production-ready FastAPI application based on this description:

"{description}"

Requirements:
1. Use FastAPI and Pydantic models
2. Include proper error handling
3. Add input validation
4. Include docstrings and type hints
5. Make it deployable on Modal
6. Keep it simple but functional
7. Use standard library when possible, minimize dependencies
8. Include a health check endpoint

The code should be a complete Modal app with @modal.web_endpoint decorators.

Return ONLY valid Python code, no explanations. The code should be production-ready.

Example structure:
```python
import modal
from pydantic import BaseModel

app = modal.App("api-name")

class RequestModel(BaseModel):
    # fields here
    pass

class ResponseModel(BaseModel):
    # fields here
    pass

@app.function()
@modal.web_endpoint(method="POST")
def main_endpoint(data: dict):
    # implementation
    return {{"result": "value"}}

@app.function()
@modal.web_endpoint(method="GET")
def health():
    return {{"status": "healthy"}}
```

Generate the complete code now:"""

        try:
            response = self.client.messages.create(
                model=self.model,
                max_tokens=4096,
                temperature=0.3,  # Lower temperature for more consistent code
                messages=[{
                    "role": "user",
                    "content": prompt
                }]
            )

            # Extract code from response
            code = response.content[0].text

            # Clean up code (remove markdown code blocks if present)
            if "```python" in code:
                code = code.split("```python")[1].split("```")[0].strip()
            elif "```" in code:
                code = code.split("```")[1].split("```")[0].strip()

            # Generate endpoint name from description
            endpoint_name = self._generate_endpoint_name(description)

            return {
                "code": code,
                "endpoint_name": endpoint_name,
                "description": description,
                "status": "success"
            }

        except Exception as e:
            return {
                "code": "",
                "endpoint_name": "",
                "description": description,
                "status": "error",
                "error": str(e)
            }

    def _generate_endpoint_name(self, description: str) -> str:
        """Generate a URL-friendly endpoint name from description"""
        # Take first few words, lowercase, replace spaces with hyphens
        words = description.lower().split()[:4]
        name = "-".join(word.strip(".,!?;:") for word in words)
        # Remove any non-alphanumeric characters except hyphens
        name = "".join(c for c in name if c.isalnum() or c == "-")
        return f"api-{name}"

    def validate_code(self, code: str) -> Dict[str, any]:
        """
        Validate that generated code is syntactically correct

        Returns:
            Dict with 'valid' boolean and 'error' if invalid
        """
        try:
            compile(code, "<string>", "exec")

            # Check for required components
            required = ["modal.App", "@modal.web_endpoint"]
            missing = [req for req in required if req not in code]

            if missing:
                return {
                    "valid": False,
                    "error": f"Missing required components: {', '.join(missing)}"
                }

            return {"valid": True, "error": None}

        except SyntaxError as e:
            return {
                "valid": False,
                "error": f"Syntax error: {str(e)}"
            }

# Example usage
if __name__ == "__main__":
    import sys

    if len(sys.argv) < 2:
        print("Usage: python generator.py 'your api description'")
        sys.exit(1)

    description = " ".join(sys.argv[1:])

    generator = APIGenerator()
    result = generator.generate_api_code(description)

    if result["status"] == "success":
        print(f"Generated API: {result['endpoint_name']}")
        print("\n--- Generated Code ---")
        print(result["code"])

        # Validate
        validation = generator.validate_code(result["code"])
        print(f"\n--- Validation ---")
        print(f"Valid: {validation['valid']}")
        if not validation["valid"]:
            print(f"Error: {validation['error']}")
    else:
        print(f"Error: {result.get('error', 'Unknown error')}")

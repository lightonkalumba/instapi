"""
Modal Hello World Example
This file demonstrates basic Modal deployment and can be used to verify Modal setup.
"""

import modal

# Create a Modal app
app = modal.App("instapi-hello-world")

@app.function()
@modal.web_endpoint(method="GET")
def hello():
    """Simple hello world endpoint to test Modal deployment"""
    return {"message": "Hello from InstAPI on Modal!", "status": "success"}

@app.function()
@modal.web_endpoint(method="POST")
def echo(data: dict):
    """Echo endpoint to test POST requests"""
    return {"received": data, "message": "Echo successful"}

# For local testing
if __name__ == "__main__":
    print("Deploying hello world to Modal...")
    print("After deployment, you'll receive URLs for the endpoints.")
    print("Run: modal deploy modal_hello.py")

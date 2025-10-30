"""
Modal Deployment Manager
Handles dynamic deployment of generated APIs to Modal
"""

import modal
import os
import tempfile
import subprocess
from typing import Dict, Optional
import hashlib
import time

class ModalDeployer:
    def __init__(self):
        """Initialize Modal deployer"""
        self.deployed_apps = {}

    def deploy_api(self, code: str, endpoint_name: str) -> Dict[str, any]:
        """
        Deploy generated API code to Modal

        Args:
            code: Python code for the Modal app
            endpoint_name: Unique name for this API

        Returns:
            Dict with deployment status and endpoint URL
        """
        try:
            # Create a temporary file with the code
            with tempfile.NamedTemporaryFile(
                mode='w',
                suffix='.py',
                delete=False,
                dir='/tmp'
            ) as f:
                # Ensure the app name is unique and valid
                app_name = f"instapi-{endpoint_name}-{int(time.time())}"

                # Replace app name in code to ensure uniqueness
                modified_code = code.replace(
                    'modal.App("',
                    f'modal.App("{app_name}"'
                )

                f.write(modified_code)
                temp_file = f.name

            # Deploy to Modal using subprocess
            # This runs: modal deploy <file>
            result = subprocess.run(
                ["modal", "deploy", temp_file],
                capture_output=True,
                text=True,
                timeout=30
            )

            # Clean up temp file
            os.unlink(temp_file)

            if result.returncode == 0:
                # Parse the output to get endpoint URLs
                urls = self._parse_modal_output(result.stdout)

                deployment_info = {
                    "status": "success",
                    "endpoint_name": endpoint_name,
                    "app_name": app_name,
                    "urls": urls,
                    "timestamp": time.time()
                }

                self.deployed_apps[endpoint_name] = deployment_info
                return deployment_info

            else:
                return {
                    "status": "error",
                    "error": result.stderr or result.stdout,
                    "endpoint_name": endpoint_name
                }

        except subprocess.TimeoutExpired:
            return {
                "status": "error",
                "error": "Deployment timeout (>30s)",
                "endpoint_name": endpoint_name
            }
        except Exception as e:
            return {
                "status": "error",
                "error": str(e),
                "endpoint_name": endpoint_name
            }

    def _parse_modal_output(self, output: str) -> list:
        """
        Parse Modal CLI output to extract endpoint URLs

        Modal outputs lines like:
        └── 🔨 Created web function main_endpoint => https://username--app-name-main-endpoint.modal.run
        """
        urls = []
        lines = output.split('\n')

        for line in lines:
            if 'https://' in line and 'modal.run' in line:
                # Extract URL from the line
                url_start = line.find('https://')
                if url_start != -1:
                    url = line[url_start:].strip()
                    # Extract function name if present
                    if '=>' in line:
                        func_name = line.split('=>')[0].strip().split()[-1]
                        urls.append({
                            "function": func_name,
                            "url": url
                        })
                    else:
                        urls.append({
                            "function": "unknown",
                            "url": url
                        })

        return urls

    def get_deployment_status(self, endpoint_name: str) -> Optional[Dict]:
        """Get deployment information for an endpoint"""
        return self.deployed_apps.get(endpoint_name)

    def list_deployments(self) -> Dict[str, Dict]:
        """List all deployed APIs"""
        return self.deployed_apps


# Example usage
if __name__ == "__main__":
    # Test deployment with a simple example
    test_code = """
import modal

app = modal.App("test-api")

@app.function()
@modal.web_endpoint(method="GET")
def hello():
    return {"message": "Hello from test deployment!"}

@app.function()
@modal.web_endpoint(method="POST")
def echo(data: dict):
    return {"received": data}
"""

    deployer = ModalDeployer()
    print("Testing Modal deployment...")

    result = deployer.deploy_api(test_code, "test-api")

    if result["status"] == "success":
        print(f"✅ Deployment successful!")
        print(f"App name: {result['app_name']}")
        print(f"Endpoints:")
        for url_info in result["urls"]:
            print(f"  - {url_info['function']}: {url_info['url']}")
    else:
        print(f"❌ Deployment failed: {result['error']}")

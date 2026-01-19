import requests

token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0ZXN0dXNlckBlbWFpbC5jb20iLCJleHAiOjE3Njg4MjkzMDV9.nZkXkyY8GjuFtvWWG7BQH5zemAwpUOIa3YBQrU-rblU"

# Test scan upload
with open("test_scan.jpg", "rb") as f:
    files = {"file": f}
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.post("http://localhost:8000/analyze", files=files, headers=headers)
    print("Upload Response:")
    print(response.status_code)
    print(response.json())

# Test scan history
headers = {"Authorization": f"Bearer {token}"}
response = requests.get("http://localhost:8000/scans", headers=headers)
print("\nScan History Response:")
print(response.status_code)
print(response.json())

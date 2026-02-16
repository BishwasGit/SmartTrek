import requests

def test_treks_endpoint():
    url = "http://localhost:8000/api/v1/treks"
    try:
        response = requests.get(url)
        print(f"Status Code: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Treks Found: {len(data)}")
            print("First 2 items:", data[:2])
        else:
            print("Error Response:", response.text)
    except Exception as e:
        print(f"Request Failed: {e}")

if __name__ == "__main__":
    test_treks_endpoint()

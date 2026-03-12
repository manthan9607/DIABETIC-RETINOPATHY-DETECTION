import sys
from inference_sdk import InferenceHTTPClient

# Setup client
client = InferenceHTTPClient(
    api_url="https://detect.roboflow.com",  # Use "http://127.0.0.1:9001" if running locally
    api_key="2bKGwVs3WJ5r1LwUcNqE"  # Your actual API key
)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python run_workflow.py <image_path>")
        sys.exit(1)
    image_path = sys.argv[1]
    print(f"[DEBUG] Predicting for image: {image_path}")
    result = client.run_workflow(
        workspace_name="beatfeature",
        workflow_id="custom-workflow",
        images={
            "image": image_path
        }
    )
    # Extract and print only the predicted class
    try:
        predictions = result[0]["predictions"]
        predicted_classes = predictions.get("predicted_classes", [])
        if predicted_classes:
            print(f"[DEBUG] Predicted class: {predicted_classes[0]}")
            print(predicted_classes[0])
        else:
            print("No prediction")
    except Exception as e:
        print("Error in prediction")

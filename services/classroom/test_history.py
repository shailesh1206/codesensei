import json

ai_response = {"actions": [{"type": "speak", "content": "hello", "audio_base64": "MASSIVE_STRING_12345" * 1000}]}

history_response = dict(ai_response)
if "actions" in history_response:
    for action in history_response["actions"]:
        if "audio_base64" in action:
            del action["audio_base64"]

print("History response length:", len(json.dumps(history_response)))
print("Original AI response length:", len(json.dumps(ai_response)))

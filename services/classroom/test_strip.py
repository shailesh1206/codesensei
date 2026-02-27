import json
audio_b64 = "12345" * 10000
initial_ai_response = {"actions": [{"type": "speak", "audio_base64": audio_b64}]}
history_response = dict(initial_ai_response)
if "actions" in history_response:
    for action in history_response["actions"]:
        if "audio_base64" in action:
            del action["audio_base64"]
            
print(len(json.dumps(history_response)))
print(len(json.dumps(initial_ai_response)))

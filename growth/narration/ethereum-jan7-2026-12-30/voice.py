import json,base64,os,urllib.request
from pathlib import Path
from api import eleven
lines=[x['text'] for x in json.loads(Path(__file__).with_name("lines.json").read_text())]
sub=eleven('user/subscription')
if sub.get('can_extend_character_limit') is not False or sub['character_limit']-sub['character_count'] < sum(map(len,lines))*2:
    raise SystemExit('Insufficient included allowance')
out=Path("voice-recap");out.mkdir()
for i,line in enumerate(lines):
    body={"text":line,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":.5,"similarity_boost":.75,"style":.1,"use_speaker_boost":True}}
    req=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/TX3LPaxmHKxFdv7VOQHJ/with-timestamps?output_format=mp3_44100_128",data=json.dumps(body).encode(),headers={"xi-api-key":os.environ["ELEVENLABS_API_KEY"],"Content-Type":"application/json"})
    with urllib.request.urlopen(req,timeout=110) as response: v=json.load(response)
    (out/f"{i}.mp3").write_bytes(base64.b64decode(v["audio_base64"]))
    (out/f"{i}.json").write_text(json.dumps(v["alignment"]))
    print(f"Line {i+1} rendered",flush=True)
